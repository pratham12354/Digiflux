
"use client";

import { useState } from "react";

import { DashboardHeader } from "./DashboardHeader";
import { ChatInput } from "./chat/ChatInput";
import { ChatMessages } from "./chat/ChatMessages";

import { useChat } from "../hooks/useChat";
import type { ChatMessage } from "../types/chat.types";

export function DashboardContent() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const { mutateAsync, isPending } = useChat();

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

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");

    try {
      const response = await mutateAsync({
        question: trimmedQuestion,
      });

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      };

      setMessages((previous) => [...previous, errorMessage]);
    }
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <DashboardHeader />

      <main className="mx-auto flex w-full max-w-4xl min-h-0 flex-1 flex-col px-6">
        {/* Scrollable chat messages */}
        <div className="min-h-0 flex-1 overflow-y-auto py-8 pr-4">
          <ChatMessages messages={messages} />

          {isPending && (
            <p className="mt-4 text-sm text-muted-foreground">
              AI is thinking...
            </p>
          )}
        </div>

        {/* Fixed bottom chat input */}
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
