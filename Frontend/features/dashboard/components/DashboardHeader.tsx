"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAppSelector } from "@/store/hooks";
import { useLogout } from "@/features/auth/hooks/useLogout";

export function DashboardHeader() {
  const user = useAppSelector((state) => state.auth.user);
  const { handleLogout } = useLogout();

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background px-6">
      <h1 className="text-xl font-bold">RAG Application</h1>

      <div className="flex items-center gap-4">
        <ThemeToggle />

        <span className="text-sm font-medium">
          {user?.name}
        </span>

        <Button
          variant="destructive"
          size="sm"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </header>
  );
}
