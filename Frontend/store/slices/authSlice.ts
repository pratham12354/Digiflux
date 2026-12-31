
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: number;
  name: string;
  email: string;
  role: "hr" | "employee";
}

interface AuthState {
  user: User | null;
  status: "loading" | "authenticated" | "unauthenticated";
}

const initialState: AuthState = {
  user: null,
  status: "loading",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.status = "authenticated";
    },

    setUnauthenticated: (state) => {
      state.user = null;
      state.status = "unauthenticated";
    },

    logout: (state) => {
      state.user = null;
      state.status = "unauthenticated";
    },
  },
});

export const {
  setCredentials,
  setUnauthenticated,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
