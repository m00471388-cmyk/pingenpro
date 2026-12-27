import { ReactNode } from "react";
import { useMaintenanceMode } from "@/hooks/useMaintenanceMode";
import { useAuth } from "@/contexts/AuthContext";
import MaintenancePage from "@/components/MaintenancePage";
import PageLoader from "@/components/ui/PageLoader";

const MaintenanceGuard = ({ children }: { children: ReactNode }) => {
  const { isMaintenanceMode, isLoading } = useMaintenanceMode();
  const { isAdmin, loading: authLoading } = useAuth();

  if (isLoading || authLoading) return <PageLoader message="Loading..." />;
  if (isMaintenanceMode && !isAdmin) return <MaintenancePage />;

  return <>{children}</>;
};

export default MaintenanceGuard;
