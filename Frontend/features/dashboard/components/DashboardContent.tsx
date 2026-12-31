
"use client";

import { useEffect, useState } from "react";

import { DashboardHeader } from "./DashboardHeader";
import { ChatInput } from "./chat/ChatInput";
import { ChatMessages } from "./chat/ChatMessages";

import { useChat } from "../hooks/useChat";
import type { ChatMessage } from "../types/chat.types";

export function DashboardContent() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const { mutateAsync, isPending, answer } = useChat();

  // Update the assistant message whenever a new chunk arrives.
  useEffect(() => {
    if (!answer) return;

    setMessages((previous) => {
      const updated = [...previous];
      const lastMessage = updated[updated.length - 1];

      if (lastMessage?.role === "assistant") {
        updated[updated.length - 1] = {
          ...lastMessage,
          content: answer,
        };
      }

      return updated;
    });
  }, [answer]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isPending) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedQuestion,
    };

    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "",
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    setQuestion("");

    try {
      await mutateAsync({
        question: trimmedQuestion,
      });
    } catch (error) {
      setMessages((previous) => {
        const updated = [...previous];
        const lastMessage = updated[updated.length - 1];

        if (lastMessage?.role === "assistant") {
          updated[updated.length - 1] = {
            ...lastMessage,
            content:
              error instanceof Error
                ? error.message
                : "Something went wrong. Please try again.",
          };
        }

        return updated;
      });
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <DashboardHeader />

      <main className="mx-auto flex w-full max-w-4xl min-h-0 flex-1 flex-col px-6">
        <div className="min-h-0 flex-1 overflow-y-auto py-8 pr-4">
          <ChatMessages messages={messages} />

          {isPending && !answer && (
            <p className="mt-4 text-sm text-muted-foreground">
              AI is thinking...
            </p>
          )}
        </div>

        <ChatInput
          question={question}
          isPending={isPending}
          onQuestionChange={setQuestion}
          onSubmit={handleSubmit}
        />
      </main>
    </div>
  );
}
