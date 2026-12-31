
"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { DashboardHeader } from "./DashboardHeader";
import { ChatInput } from "./chat/ChatInput";
import { ChatMessages } from "./chat/ChatMessages";

import { useChat } from "../hooks/useChat";
import type { ChatMessage } from "../types/chat.types";

export function DashboardContent() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const chatContainerRef = useRef<HTMLDivElement>(null);
  const chatContentRef = useRef<HTMLDivElement>(null);

  const { mutateAsync, isPending, answer } = useChat();

  // Scroll to the absolute bottom of the chat.
  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const container = chatContainerRef.current;

    if (!container) return;

    requestAnimationFrame(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior,
      });
    });
  }, []);

  // Update the assistant message whenever a new streaming chunk arrives.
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

  // Scroll after messages and loading state update.
  useLayoutEffect(() => {
    scrollToBottom();
  }, [messages, isPending, scrollToBottom]);

  // Observe content height changes during streaming.
  useEffect(() => {
    const container = chatContainerRef.current;
    const content = chatContentRef.current;

    if (!container || !content) return;

    const observer = new ResizeObserver(() => {
      scrollToBottom();
    });

    observer.observe(content);

    return () => observer.disconnect();
  }, [scrollToBottom]);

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
        {/* Scrollable chat container */}
        <div
          ref={chatContainerRef}
          className="chat-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain py-8 pr-4"
        >
          {/* Chat content */}
          <div ref={chatContentRef} className="space-y-4">
            <ChatMessages messages={messages} />

            {isPending && !answer && (
              <p className="text-sm text-muted-foreground">
                AI is thinking...
              </p>
            )}
          </div>
        </div>

        {/* Fixed chat input area */}
        <div className="shrink-0">
          <ChatInput
            question={question}
            isPending={isPending}
            onQuestionChange={setQuestion}
            onSubmit={handleSubmit}
          />
        </div>
      </main>
    </div>
  );
}
