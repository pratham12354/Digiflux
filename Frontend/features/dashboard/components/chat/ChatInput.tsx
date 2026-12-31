"use client";

import { Send, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChatInputProps {
  question: string;
  isPending: boolean;
  onQuestionChange: (value: string) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

export function ChatInput({
  question,
  isPending,
  onQuestionChange,
  onSubmit,
}: ChatInputProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="shrink-0 pb-6"
      autoComplete="off"
    >
      <div className="flex items-center gap-2 rounded-xl border bg-background p-2 shadow-sm">
        <Input
          name="chat-question"
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
          placeholder="Ask your question..."
          autoComplete="off"
          spellCheck={false}
          disabled={isPending}
          className="border-0 shadow-none focus-visible:ring-0"
        />

        <Button
          type="submit"
          size="icon"
          disabled={!question.trim() || isPending}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>
    </form>
  );
}
