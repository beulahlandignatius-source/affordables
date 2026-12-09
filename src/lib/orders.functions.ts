import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { isOrderStatus, type OrderEvent, type TrackedOrder } from "./order-status";

const lookup = z.object({
  reference: z.string().trim().min(3).max(40),
  email: z.string().trim().email().max(254),
});

/**
 * Looks up one order's status. Public on purpose: the database only answers when the order
 * number and the email it was placed with both match, and returns status fields only.
 */
export const trackOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => lookup.parse(data))
  .handler(async ({ data }): Promise<{ order: TrackedOrder | null }> => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });
    const { data: rows, error } = await supabase.rpc("track_order", { _reference: data.reference, _email: data.email });
    if (error) {
      console.error("track_order failed", error.message);
      throw new Error("Order lookup is unavailable");
    }
    const row = rows?.[0];
    if (!row || !isOrderStatus(row.status)) return { order: null };
    const events: OrderEvent[] = Array.isArray(row.events)
      ? row.events.flatMap((event) => {
          if (event === null || typeof event !== "object" || Array.isArray(event)) return [];
          const status = event["status"];
          const at = event["at"];
          return isOrderStatus(status) && typeof at === "string" ? [{ status, at }] : [];
        })
      : [];
    return { order: { reference: row.reference, status: row.status, updatedAt: row.updated_at, events } };
  });
