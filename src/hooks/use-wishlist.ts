import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { wishlistQuery } from "@/lib/account-data";
import { useSession } from "@/lib/auth-session";

/** The signed-in customer's saved frames, and a way to save or remove one. Empty while signed out. */
export function useWishlist() {
  const { ready, user } = useSession();
  const queryClient = useQueryClient();
  const saved = useQuery({ ...wishlistQuery, enabled: user !== null });
  const toggle = useMutation({
    mutationFn: async ({ slug, save }: { slug: string; save: boolean }) => {
      const { error } = save
        ? await supabase.from("wishlist_items").upsert({ product_key: slug }, { onConflict: "user_id,product_key", ignoreDuplicates: true })
        : await supabase.from("wishlist_items").delete().eq("product_key", slug);
      if (error) throw new Error("We could not update your saved frames");
    },
    onMutate: async ({ slug, save }) => {
      await queryClient.cancelQueries({ queryKey: wishlistQuery.queryKey });
      const before = queryClient.getQueryData(wishlistQuery.queryKey);
      queryClient.setQueryData(wishlistQuery.queryKey, (list = []) => (save ? [slug, ...list.filter((item) => item !== slug)] : list.filter((item) => item !== slug)));
      return { before };
    },
    onError: (_error, _input, context) => queryClient.setQueryData(wishlistQuery.queryKey, context?.before),
    onSettled: () => queryClient.invalidateQueries({ queryKey: wishlistQuery.queryKey }),
  });
  const slugs = user ? (saved.data ?? []) : [];
  return { ready, signedIn: user !== null, slugs, has: (slug: string) => slugs.includes(slug), toggle: (slug: string, save: boolean) => toggle.mutate({ slug, save }), failed: toggle.isError };
}
