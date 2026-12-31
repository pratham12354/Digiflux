
import { useMutation } from "@tanstack/react-query";
import { useAppDispatch } from "@/store/hooks";
import { loginUser } from "../services/authService";
import { setCredentials } from "@/store/slices/authSlice";

export function useLogin() {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      dispatch(setCredentials(data.user));
    },
  });
}
