
"use client";

import { useEffect } from "react";
import { useAppDispatch } from "@/store/hooks";
import {
  setCredentials,
  setUnauthenticated,
} from "@/store/slices/authSlice";

export function AuthSessionProvider() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const controller = new AbortController();

    async function restoreSession() {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (response.ok) {
          const data = await response.json();
          dispatch(setCredentials(data));
        } else if (response.status === 401) {
          dispatch(setUnauthenticated());
        } else {
          throw new Error("Unable to restore session");
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Session restoration failed:", error);
        }
      }
    }

    restoreSession();

    return () => controller.abort();
  }, [dispatch]);

  return null;
}
