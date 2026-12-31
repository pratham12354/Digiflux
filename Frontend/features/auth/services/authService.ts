
import api from "@/lib/axios";
import type {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  User,
} from "../types/auth.types";

export const registerUser = async (
  userData: RegisterRequest
): Promise<RegisterResponse> => {
  const response = await api.post<RegisterResponse>(
    "/auth/register",
    userData
  );

  return response.data;
};

export const loginUser = async (
  userData: LoginRequest
): Promise<{ user: User }> => {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Login failed");
  }

  return data;
};
