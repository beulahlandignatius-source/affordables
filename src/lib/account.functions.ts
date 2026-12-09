import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Deletes the signed-in customer's account for good: profile, saved addresses and saved frames go,
 * and their past orders are kept for the shop's records but no longer linked to anyone.
 */
export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ ok: boolean }> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const userId = context.userId;
    const steps = await Promise.all([
      supabaseAdmin.from("addresses").delete().eq("user_id", userId),
      supabaseAdmin.from("wishlist_items").delete().eq("user_id", userId),
      supabaseAdmin.from("orders").update({ user_id: null }).eq("user_id", userId),
    ]);
    const failed = steps.find((step) => step.error);
    if (failed?.error) {
      console.error("deleteAccount cleanup failed", failed.error.message);
      return { ok: false };
    }
    const { error } = await supabaseAdmin.auth.admin.deleteUser(userId);
    if (error) {
      console.error("deleteAccount failed", error.message);
      return { ok: false };
    }
    return { ok: true };
  });
