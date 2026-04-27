import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import { ensureSession, logout } from "./api";
import { mockSession } from "./mockData";
import type { User } from "./types";

interface SessionState {
  loading: boolean;
  authenticated: boolean;
  user: User | null;
}

interface SessionContextValue extends SessionState {
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<SessionState>({
    loading: true,
    authenticated: false,
    user: null
  });

  useEffect(() => {
    let mounted = true;

    async function bootstrapSession() {
      try {
        const data = await ensureSession();
        if (!mounted) return;
        setSession({
          loading: false,
          authenticated: Boolean(data?.authenticated),
          user: data?.user || null
        });
      } catch {
        if (!mounted) return;
        const useMock = import.meta.env.VITE_ENABLE_MOCKS === "true";
        if (useMock) {
          setSession({
            loading: false,
            authenticated: true,
            user: mockSession.user
          });
        } else {
          setSession({ loading: false, authenticated: false, user: null });
        }
      }
    }

    bootstrapSession();

    return () => {
      mounted = false;
    };
  }, []);

  const value = useMemo<SessionContextValue>(() => {
    return {
      ...session,
      async signOut() {
        try {
          await logout();
        } finally {
          setSession({ loading: false, authenticated: false, user: null });
        }
      }
    };
  }, [session]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within SessionProvider");
  }

  return context;
}
