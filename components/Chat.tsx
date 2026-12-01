"use client";

import { useState } from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import type { Message } from "@/types/chat";

export default function Chat({
  messages,
  onSendMessage,
  isLoading,
}: {
  messages: Message[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}) {
  const isEmpty = messages.length === 0;

  return (
    <div className="flex flex-col min-h-0 flex-1 bg-background">
      <div className="flex flex-col flex-1 min-h-0 w-full max-w-5xl mx-auto">
        {isEmpty ? (
          <div className="flex flex-1 justify-center items-center">
            <div className="relative w-full">
                <h1 className="absolute bottom-full mb-8 w-full text-center text-3xl">How can I help you today?</h1>
                <MessageInput onSend={onSendMessage} isLoading={isLoading} />
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
              <MessageList messages={messages} isLoading={isLoading} />
            </div>
            <div className="px-8 pb-6 pt-2">
              <MessageInput onSend={onSendMessage} isLoading={isLoading} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
