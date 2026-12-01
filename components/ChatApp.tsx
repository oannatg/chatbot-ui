"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Chat from "@/components/Chat";
import type { Conversation } from "@/types/chat";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function ChatApp() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [loadingConversationIds, setLoadingConversationIds] = useState<
    string[]
  >([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("conversations");

    console.log("Saved conversations:", saved);

    if (saved) {
      setConversations(JSON.parse(saved));
      setActiveConversationId(
        localStorage.getItem("activeConversationId") || null,
      );
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    localStorage.setItem("conversations", JSON.stringify(conversations));
    localStorage.setItem("activeConversationId", activeConversationId ?? "");
  }, [conversations, isHydrated, activeConversationId]);

  const handleNewChat = () => {
    const newId = crypto.randomUUID();
    console.log("Creating new conversation with id:", newId);
    setConversations((prevConversations) => {
      const newConversation = {
        id: newId,
        title: "New Conversation",
        messages: [],
      };

      return [...prevConversations, newConversation];
    });

    setActiveConversationId(newId);
    setIsSidebarOpen(false);
  };

  const handleSendMessage = async (message: string) => {
    const conversationId = activeConversationId ?? crypto.randomUUID();
    if (activeConversationId === null) {
      setConversations((prevConversations) => {
        const newConversation = {
          id: conversationId,
          title: message,
          messages: [{ id: 1, message, isUser: true }],
        };

        return [...prevConversations, newConversation];
      });

      setActiveConversationId(conversationId);
    } else {
      setConversations((prevConversations) => {
        return prevConversations.map((conversation) => {
          if (conversation.id === conversationId) {
            const prevMessages = conversation.messages;
            return {
              ...conversation,
              title: prevMessages.length === 0 ? message : conversation.title,
              messages: [
                ...prevMessages,
                {
                  id: prevMessages.length + 1,
                  message,
                  isUser: true,
                  isError: false,
                },
              ],
            };
          }
          return conversation;
        });
      });
    }

    try {
      setLoadingConversationIds((prev) => [...prev, conversationId]);
      const currentMessages =
        conversations.find((conversation) => conversation.id === conversationId)
          ?.messages ?? [];
      const history = [
        ...currentMessages,
        {
          id: currentMessages.length + 1,
          message,
          isUser: true,
          isError: false,
        },
      ].filter((msg) => !msg.isError);
      console.log(history);
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: history }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();

      setConversations((prevConversations) => {
        return prevConversations.map((conversation) => {
          if (conversation.id === conversationId) {
            const prevMessages = conversation.messages;
            return {
              ...conversation,
              messages: [
                ...prevMessages,
                {
                  id: prevMessages.length + 1,
                  message: data.reply,
                  isUser: false,
                  isError: false,
                },
              ],
            };
          }
          return conversation;
        });
      });
    } catch (error) {
      console.error("Error fetching AI response:", error);
      setConversations((prevConversations) => {
        return prevConversations.map((conversation) => {
          if (conversation.id === conversationId) {
            const prevMessages = conversation.messages;
            return {
              ...conversation,
              messages: [
                ...prevMessages,
                {
                  id: prevMessages.length + 1,
                  message:
                    "An error occurred while fetching the AI response. Please try again later.",
                  isUser: false,
                  isError: true,
                },
              ],
            };
          }
          return conversation;
        });
      });
    } finally {
      setLoadingConversationIds((prev) =>
        prev.filter((id) => id !== conversationId),
      );
    }
  };

  const handleDeleteConversation = (conversationId: string) => {
    setConversations((prevConversations) =>
      prevConversations.filter((c) => c.id !== conversationId),
    );
    setActiveConversationId((prevActiveId) =>
      prevActiveId === conversationId ? null : prevActiveId,
    );
  };

  const handleSelectConversation = (conversationId: string) => {
    setActiveConversationId(conversationId);
    setIsSidebarOpen(false);
  };

  const activeConversationMessages =
    conversations.find(
      (conversation) => conversation.id === activeConversationId,
    )?.messages || [];

  const isActiveConversationLoading = loadingConversationIds.includes(
    activeConversationId ?? "",
  );

  return (
    <main className="relative flex h-dvh">
      <div
        className={`
        ${isSidebarOpen ? "block" : "hidden"}
        absolute inset-y-0 left-0 z-20
        rounded-r-2xl overflow-hidden shadow-xl
        md:static md:block md:rounded-none md:shadow-none
    `}
      >
        <Sidebar
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          onDeleteConversation={(id) => handleDeleteConversation(id)}
          conversations={conversations}
          activeConversationId={activeConversationId}
        />
        <div className="absolute top-3 right-4 md:hidden">
          <Button
            size="icon"
            className="size-10 rounded-full bg-neutral-200 text-foreground hover:bg-neutral-300"
            aria-label="Close sidebar"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X strokeWidth={2.5} className="size-4" />
          </Button>
        </div>
      </div>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-10 bg-black/50 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <div className="flex flex-col flex-1 min-w-0">
        <div className="md:hidden shrink-0 pl-4 pt-4">
          <Button
            size="icon"
            className="size-10 rounded-full bg-neutral-200 text-foreground hover:bg-neutral-300"
            aria-label="Open sidebar"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu strokeWidth={2.5} className="size-4" />
          </Button>
        </div>
        <Chat
          onSendMessage={handleSendMessage}
          messages={activeConversationMessages}
          isLoading={isActiveConversationLoading}
        />
      </div>
    </main>
  );
}
