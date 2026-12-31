
import type { ChatRequest } from "../types/chat.types";

export const askQuestion = async (
  data: ChatRequest,
  onChunk: (chunk: string) => void
): Promise<void> => {
  const response = await fetch("/api/chat/ask", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(
      result.detail || "Failed to get chatbot response"
    );
  }

  if (!response.body) {
    throw new Error("Response stream is not available");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, {
        stream: true,
      });

      if (chunk) {
        onChunk(chunk);
      }
    }

    const remaining = decoder.decode();

    if (remaining) {
      onChunk(remaining);
    }
  } finally {
    reader.releaseLock();
  }
};
