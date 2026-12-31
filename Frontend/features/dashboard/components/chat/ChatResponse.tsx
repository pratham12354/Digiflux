
interface ChatResponseProps {
  answer: string;
}

export function ChatResponse({ answer }: ChatResponseProps) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] rounded-2xl border bg-muted px-4 py-3">
        <p className="whitespace-pre-wrap text-sm leading-7">
          {answer}
        </p>
      </div>
    </div>
  );
}
