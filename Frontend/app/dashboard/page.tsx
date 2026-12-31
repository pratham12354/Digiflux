
import { Suspense } from "react";
import { DashboardAuthGuard } from "@/features/auth/components/DashboardAuthGuard";
import { DashboardContent } from "@/features/dashboard/components/DashboardContent";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading dashboard...
        </div>
      }
    >
      <DashboardAuthGuard>
        <DashboardContent />
      </DashboardAuthGuard>
    </Suspense>
  );
}
