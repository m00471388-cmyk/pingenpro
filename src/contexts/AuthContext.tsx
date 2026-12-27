import { createContext, useContext, useEffect, useState, ReactNode, useMemo, useCallback } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess } from "@/lib/errorHandler";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  adminCheckComplete: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminCheckComplete, setAdminCheckComplete] = useState(false);

  const checkAdminStatus = useCallback(async (userId: string, userEmail: string | undefined): Promise<boolean> => {
    try {
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .maybeSingle();
      
      if (roleData) {
        return true;
      }

      if (userEmail) {
        const { data: approvedEmail } = await supabase
          .from("admin_approved_emails")
          .select("id")
          .eq("email", userEmail.toLowerCase())
          .maybeSingle();

        if (approvedEmail) {
          const { error } = await supabase
            .from("user_roles")
            .insert({ user_id: userId, role: "admin" });
          
          if (!error) {
            return true;
          }
        }
      }

      return false;
    } catch (error) {
      console.error("Error checking admin status:", error);
      return false;
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    let initialized = false;

    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        if (!isMounted) return;

        // Update session and user state immediately
        setSession(currentSession);
        setUser(currentSession?.user ?? null);

        if (currentSession?.user) {
          // Use setTimeout to avoid potential race conditions
          setTimeout(async () => {
            if (!isMounted) return;
            const adminStatus = await checkAdminStatus(currentSession.user.id, currentSession.user.email);
            if (isMounted) {
              setIsAdmin(adminStatus);
              setAdminCheckComplete(true);
            }
          }, 0);
        } else {
          setIsAdmin(false);
          setAdminCheckComplete(true);
        }

        // Set loading to false after processing
        if (initialized || event !== 'INITIAL_SESSION') {
          setLoading(false);
        }
      }
    );

    // THEN get initial session
    supabase.auth.getSession().then(async ({ data: { session: currentSession } }) => {
      if (!isMounted) return;

      setSession(currentSession);
      setUser(currentSession?.user ?? null);

      if (currentSession?.user) {
        const adminStatus = await checkAdminStatus(currentSession.user.id, currentSession.user.email);
        if (isMounted) {
          setIsAdmin(adminStatus);
        }
      }

      if (isMounted) {
        setAdminCheckComplete(true);
        setLoading(false);
        initialized = true;
      }
    }).catch((error) => {
      console.error("Error getting session:", error);
      if (isMounted) {
        setAdminCheckComplete(true);
        setLoading(false);
        initialized = true;
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [checkAdminStatus]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setIsAdmin(false);
    setAdminCheckComplete(true);
    showSuccess("Signed Out", "You have been successfully logged out.");
  }, []);

  const value = useMemo(() => ({
    user,
    session,
    loading,
    signOut,
    isAdmin,
    adminCheckComplete
  }), [user, session, loading, signOut, isAdmin, adminCheckComplete]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}