"use client";

import { useEffect } from "react";
import api from "@/lib/axios";

export function AxiosInterceptor() {
  useEffect(() => {
    const interceptorId = api.interceptors.request.use(
      (config) => {
        config.withCredentials = true;
        return config;
      }
    );

    return () => {
      api.interceptors.request.eject(interceptorId);
    };
  }, []);

  return null;
}