
"use client";

import { ReactNode, Suspense } from "react";

import { ReduxProvider } from "@/providers/ReduxProvider";
import { QueryProvider } from "@/providers/QueryProvider";

export function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <QueryProvider>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            Loading application...
          </div>
        }
      >
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </Suspense>
    </QueryProvider>
  );
}
