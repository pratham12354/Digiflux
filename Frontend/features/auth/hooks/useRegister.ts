
"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../services/authService";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: registerUser,

    onSuccess: (data) => {
      console.log("Registration successful:", data);

      router.push("/login");
    },

    onError: (error) => {
    },
  });
}
