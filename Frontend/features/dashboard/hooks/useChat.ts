
import { useMutation } from "@tanstack/react-query";

import { askQuestion } from "../services/chatService";

export function useChat() {
  return useMutation({
    mutationFn: askQuestion,
  });
}
