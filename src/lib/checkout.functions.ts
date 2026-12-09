import { createServerFn } from "@tanstack/react-start";
import { buildOrder, checkoutSchema, makeReference, type PlacedOrder } from "./checkout";

/**
 * Places an order. Public on purpose (shoppers can buy without an account): every field is validated,
 * prices and fees are worked out here from the catalog, and the saved order can afterwards only
 * be looked up with its number and email. No payment is taken; the order is saved as unpaid.
 */
export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => checkoutSchema.parse(data))
  .handler(async ({ data }): Promise<{ order: PlacedOrder | null }> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // A signed-in shopper's order is linked to their account so it shows under "My orders".
    const { getRequestHeader } = await import("@tanstack/react-start/server");
    const bearer = getRequestHeader("authorization")?.replace(/^Bearer\s+/i, "");
    let userId: string | null = null;
    if (bearer) {
      const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(bearer);
      if (authError || !authData.user) throw new Error("Your session expired. Please sign in again.");
      userId = authData.user.id;
    }
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const order = buildOrder(data, makeReference(crypto.getRandomValues(new Uint8Array(6))), new Date().toISOString());
      if (!order) return { order: null };
      const { error } = await supabaseAdmin.from("orders").insert({
        reference: order.reference,
        email: order.email,
        customer_name: order.name,
        phone: order.phone,
        fulfilment: order.destination.mode,
        destination: order.destination,
        payment_method: order.payment.method,
        payment_details: order.payment,
        items: order.items,
        promo: order.promo ?? null,
        subtotal: order.subtotal,
        discount: order.discount,
        delivery_fee: order.deliveryFee,
        total: order.total,
        user_id: userId,
      });
      if (!error) return { order };
      // 23505: the order number is already taken; draw another.
      if (error.code !== "23505") {
        console.error("placeOrder failed", error.message);
        throw new Error("We could not place your order");
      }
    }
    throw new Error("We could not place your order");
  });
