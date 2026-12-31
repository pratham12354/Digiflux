
import type {
  LoginFormValues,
  RegisterFormValues,
} from "../schemas/authSchema";

export interface User {
  id: number;
  name: string;
  email: string;
  role: "hr" | "employee";
}

export type RegisterRequest = Omit<
  RegisterFormValues,
  "confirmPassword"
>;

export type LoginRequest = LoginFormValues;

export type RegisterResponse = User;

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}
