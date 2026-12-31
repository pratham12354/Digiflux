
"use client";

import { useState } from "react";
import { Provider } from "react-redux";

import { makeStore } from "@/store";
import type { AppStore } from "@/store";

import { AuthSessionProvider } from "@/providers/AuthSessionProvider";

export function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store] = useState<AppStore>(() => makeStore());

  return (
    <Provider store={store}>
      <AuthSessionProvider />
      {children}
    </Provider>
  );
}
