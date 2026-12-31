
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import { askQuestion } from "../services/chatService";
import type { ChatRequest } from "../types/chat.types";

export function useChat() {
  const [answer, setAnswer] = useState("");

  const mutation = useMutation({
    mutationFn: async (data: ChatRequest) => {
      setAnswer("");

      let queue = "";
      let streamFinished = false;

      const streamPromise = askQuestion(data, (chunk) => {
        queue += chunk;
      }).then(() => {
        streamFinished = true;
      }).catch((error) => {
        streamFinished = true;
        throw error;
      });

      while (!streamFinished || queue.length > 0) {
        if (queue.length > 0) {
          const nextChunk = queue.slice(0, 2);
          queue = queue.slice(2);

          setAnswer((previous) => previous + nextChunk);

          await new Promise((resolve) =>
            setTimeout(resolve, 25)
          );
        } else {
          await new Promise((resolve) =>
            setTimeout(resolve, 10)
          );
        }
      }

      await streamPromise;
    },
  });

  return {
    ...mutation,
    answer,
  };
}
