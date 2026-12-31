
import type {
  ChatRequest,
  ChatResponse,
} from "../types/chat.types";

export const askQuestion = async (
  data: ChatRequest
): Promise<ChatResponse> => {
  const response = await fetch("/api/chat/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.detail || "Failed to get chatbot response"
    );
  }

  return result;
};
