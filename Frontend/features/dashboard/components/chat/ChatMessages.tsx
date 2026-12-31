
import type { ChatMessage } from "../../types/chat.types";
import { ChatResponse } from "./ChatResponse";

interface ChatMessagesProps {
  messages: ChatMessage[];
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  if (messages.length === 0) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-3xl font-bold">
          How can I help you?
        </h2>

        <p className="mt-3 text-muted-foreground">
          Ask anything about your company policies.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <div key={message.id}>
          {message.role === "user" ? (
            <div className="flex justify-end">
              <div className="max-w-[80%] rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
                {message.content}
              </div>
            </div>
          ) : (
            <ChatResponse answer={message.content} />
          )}
        </div>
      ))}
    </div>
  );
}
