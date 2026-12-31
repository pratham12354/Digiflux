
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatResponseProps {
  answer: string;
}

export function ChatResponse({ answer }: ChatResponseProps) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[80%] rounded-2xl border bg-muted px-4 py-3">
        <div className="prose prose-sm dark:prose-invert max-w-none break-words text-sm leading-7">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {answer}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
