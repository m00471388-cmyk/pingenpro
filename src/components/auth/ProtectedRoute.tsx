import { ReactNode, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

const ProtectedRoute = ({ children, requireAdmin = false }: ProtectedRouteProps) => {
  const { user, loading, isAdmin, adminCheckComplete } = useAuth();
  const location = useLocation();
  const [isFirstTimeSetup, setIsFirstTimeSetup] = useState<boolean | null>(null);
  const [checkingSetup, setCheckingSetup] = useState(true);

  // Check if this is first-time admin setup (only for /admin/setup route)
  useEffect(() => {
    const checkFirstTimeSetup = async () => {
      // Only check for first-time setup on /admin/setup route
      if (location.pathname === "/admin/setup" && requireAdmin) {
        try {
          // Use SECURITY DEFINER RPC function to bypass RLS
          const { data, error } = await supabase.rpc("no_admins_exist");
          
          if (error) {
            console.error("Error checking admin status:", error);
            setIsFirstTimeSetup(false);
          } else {
            setIsFirstTimeSetup(data === true);
          }
        } catch (err) {
          console.error("Error in first-time setup check:", err);
          setIsFirstTimeSetup(false);
        }
      } else {
        setIsFirstTimeSetup(false);
      }
      setCheckingSetup(false);
    };
    
    checkFirstTimeSetup();
  }, [location.pathname, requireAdmin]);

  // Determine if we're still in a loading state
  const isCheckingAuth = loading || checkingSetup;
  const isCheckingAdmin = requireAdmin && !adminCheckComplete;
  const isLoading = isCheckingAuth || isCheckingAdmin;

  // Show clean loading screen with NO extra UI - just centered spinner
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Allow first-time admin setup without authentication if no admins exist
  if (isFirstTimeSetup && location.pathname === "/admin/setup") {
    return <>{children}</>;
  }

  // Require authentication for all other protected routes
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Require admin role for admin routes (unless first-time setup)
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
