import { useSyncExternalStore } from "react";
import type { AuthChangeEvent, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/** Who is signed in, for the menu and pages. `ready` is false on the server and until the saved session is read. */
export type SessionState = { ready: boolean; user: User | null };

const SERVER_STATE: SessionState = { ready: false, user: null };
let state = SERVER_STATE;
const listeners = new Set<() => void>();

/**
 * The app's one sign-in listener, started once from the root layout. It keeps `useSession()`
 * current and reports only real identity changes (not token refreshes) to `onIdentityChange`.
 */
export function watchSession(onIdentityChange: (event: AuthChangeEvent) => void): () => void {
  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user ?? null;
    if (!state.ready || state.user?.id !== user?.id || event === "USER_UPDATED") {
      state = { ready: true, user };
      listeners.forEach((listener) => listener());
    }
    if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") onIdentityChange(event);
  });
  return () => data.subscription.unsubscribe();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSession(): SessionState {
  return useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);
}
