import { queryOptions, type QueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { readItems, type OrderItem } from "@/lib/account";
import { isOrderStatus, type OrderEvent, type OrderStatus } from "@/lib/order-status";

/** Reads for the account area. They run in the browser as the signed-in customer; the database returns only that customer's rows. */

async function currentUser() {
  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;
  if (!user) throw new Error("Not signed in");
  return user;
}

export type AccountProfile = {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  avatarUrl: string | null;
  createdAt: string;
  /** False for accounts that sign in with Google or Lovable only: they have no password to change. */
  hasPassword: boolean;
  notify: { whatsapp: boolean; sms: boolean; email: boolean };
};

export const profileQuery = queryOptions({
  queryKey: ["account", "profile"],
  queryFn: async (): Promise<AccountProfile> => {
    const user = await currentUser();
    const { data, error } = await supabase.from("profiles").select("full_name, phone, avatar_url, notify_whatsapp, notify_sms, notify_email").eq("id", user.id).maybeSingle();
    if (error) throw new Error("We could not load your profile");
    const meta = user.user_metadata;
    const metaName = typeof meta["full_name"] === "string" ? meta["full_name"] : typeof meta["name"] === "string" ? meta["name"] : "";
    return {
      id: user.id,
      email: user.email ?? "",
      fullName: data?.full_name ?? metaName,
      phone: data?.phone ?? "",
      avatarUrl: data?.avatar_url ?? null,
      createdAt: user.created_at,
      hasPassword: (user.identities ?? []).some((identity) => identity.provider === "email"),
      notify: { whatsapp: data?.notify_whatsapp ?? true, sms: data?.notify_sms ?? false, email: data?.notify_email ?? true },
    };
  },
});

export type AccountOrder = {
  reference: string;
  placedAt: string;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: string;
  destination: unknown;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  promo: string | null;
  events: OrderEvent[];
};

export const ordersQuery = queryOptions({
  queryKey: ["account", "orders"],
  queryFn: async (): Promise<AccountOrder[]> => {
    await currentUser();
    const { data, error } = await supabase
      .from("orders")
      .select("reference, created_at, status, payment_method, payment_status, destination, items, subtotal, discount, delivery_fee, total, promo, order_status_events(status, created_at)")
      .order("created_at", { ascending: false });
    if (error) throw new Error("We could not load your orders");
    return data.flatMap((row): AccountOrder[] => {
      if (!isOrderStatus(row.status)) return [];
      const events = row.order_status_events
        .flatMap((event): OrderEvent[] => (isOrderStatus(event.status) ? [{ status: event.status, at: event.created_at }] : []))
        .sort((a, b) => a.at.localeCompare(b.at));
      return [{
        reference: row.reference,
        placedAt: row.created_at,
        status: row.status,
        paymentMethod: row.payment_method ?? "",
        paymentStatus: row.payment_status,
        destination: row.destination,
        items: readItems(row.items),
        subtotal: row.subtotal ?? 0,
        discount: row.discount ?? 0,
        deliveryFee: row.delivery_fee ?? 0,
        total: row.total ?? 0,
        promo: row.promo,
        events,
      }];
    });
  },
});

export type SavedAddress = { id: string; label: string; recipient: string; phone: string; gps: string; street: string; area: string; region: string; landmark: string; isDefault: boolean };

export const addressesQuery = queryOptions({
  queryKey: ["account", "addresses"],
  queryFn: async (): Promise<SavedAddress[]> => {
    await currentUser();
    const { data, error } = await supabase.from("addresses").select("id, label, recipient, phone, gps_code, street, area, region, landmark, is_default").order("is_default", { ascending: false }).order("created_at");
    if (error) throw new Error("We could not load your addresses");
    return data.map((row) => ({ id: row.id, label: row.label, recipient: row.recipient, phone: row.phone, gps: row.gps_code, street: row.street ?? "", area: row.area, region: row.region, landmark: row.landmark ?? "", isDefault: row.is_default }));
  },
});

export type MyReview = { slug: string; rating: number; body: string; updatedAt: string };

/** The customer's own product reviews, newest first. */
export const reviewsQuery = queryOptions({
  queryKey: ["account", "reviews"],
  queryFn: async (): Promise<MyReview[]> => {
    await currentUser();
    const { data, error } = await supabase.from("product_reviews").select("product_key, rating, body, updated_at").order("updated_at", { ascending: false });
    if (error) throw new Error("We could not load your reviews");
    return data.map((row) => ({ slug: row.product_key, rating: row.rating, body: row.body, updatedAt: row.updated_at }));
  },
});

/** Product slugs the customer saved, newest first. */
export const wishlistQuery = queryOptions({
  queryKey: ["account", "wishlist"],
  queryFn: async (): Promise<string[]> => {
    await currentUser();
    const { data, error } = await supabase.from("wishlist_items").select("product_key").order("created_at", { ascending: false });
    if (error) throw new Error("We could not load your saved frames");
    return data.map((row) => row.product_key);
  },
});

/** Signs the customer out and forgets their account data; the cart on this device stays. */
export async function signOutCustomer(queryClient: QueryClient): Promise<void> {
  await queryClient.cancelQueries({ queryKey: ["account"] });
  await supabase.auth.signOut();
  queryClient.removeQueries({ queryKey: ["account"] });
}
