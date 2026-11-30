import { CircleAlert } from "lucide-react";

export default function MessageBubble({
  message,
  isUser,
  isError,
}: {
  message: string;
  isUser: boolean;
  isError?: boolean;
}) {
  return (
    <div className={`flex ${isUser ? "justify-end" : ""} mb-7`}>
      <div
        className={`min-w-0 break-words whitespace-pre-wrap rounded-2xl px-4 py-2 ${isUser ? "bg-blue-100 max-w-[60%]" : ""}`}
      >
        {isError && (
          <CircleAlert className="inline-block mr-2 size-4 align-middle text-red-500" />
        )}
        {message}
      </div>
    </div>
  );
}
