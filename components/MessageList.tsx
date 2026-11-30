"use client";

import MessageBubble from "./MessageBubble";
import { useRef, useEffect } from "react";
import type { Message } from "@/types/chat";

export default function MessageList({
  messages,
  isLoading,
}: {
  messages: Message[];
  isLoading: boolean;
}) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div>
      <div>
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg.message}
            isUser={msg.isUser}
            isError={msg.isError}
          />
        ))}
      {isLoading && (<p className="pl-4 text-muted-foreground">Thinking...</p>)}
      </div>
      <div ref={bottomRef}></div>
    </div>
  );
}
