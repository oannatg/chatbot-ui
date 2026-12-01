import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { Ellipsis, Trash } from "lucide-react";
import type { Conversation } from "@/types/chat";

export default function Sidebar({
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  conversations,
  activeConversationId,
}: {
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  conversations: Conversation[];
  activeConversationId: string | null;
}) {
  console.log(
    "Conversations titles:",
    conversations.map((c) => c.title),
  );
  return (
    <div className="flex flex-col h-full w-64 bg-sidebar p-3 gap-4 border-r border-sidebar-border">
      <div className="shrink-0 md:flex items-center justify-between">
        <h2 className="text-lg font-semibold px-2.5 mb-3 md:mb-0">AskAI</h2>
        <Button
          className="cursor-pointer bg-blue-600 hover:bg-blue-700 hover:text-white text-white pr-4.5 mr-2 ml-2.5 md:ml-0"
          variant="outline"
          size="default"
          onClick={onNewChat}
        >
          <Plus strokeWidth="2.5" className="w-4 h-4 -ml-0.5" />
          New Chat
        </Button>
      </div>
      <div className="flex flex-col flex-1 min-h-0">
        <h2 className="shrink-0 text-lg font-semibold px-2.5 mb-3">
          Conversations
        </h2>
        <ul className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
          {conversations.length ? (
            conversations.toReversed().map((conversation) => (
              <li key={conversation.id}>
                <div className="relative group">
                  <Button
                    className={`w-full cursor-pointer justify-start focus-visible:ring-sidebar-ring hover:bg-neutral-200 pr-12 ${activeConversationId === conversation.id ? "bg-neutral-200 text-foreground" : ""}`}
                    variant="ghost"
                    size="default"
                    onClick={() => onSelectConversation(conversation.id)}
                  >
                    <span className="truncate">{conversation.title}</span>
                  </Button>
                  <Dialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            className="
                                absolute right-2 top-1/2 -translate-y-1/2
                                cursor-pointer

                                opacity-0
                                group-hover:opacity-100
                                data-popup-open:opacity-100

                                bg-transparent
                                hover:bg-transparent
                                data-popup-open:bg-transparent

                                transition-opacity"
                            variant="ghost"
                            size="icon"
                          >
                            <Ellipsis strokeWidth="1.5" className="w-4 h-4" />
                          </Button>
                        }
                      />
                      <DropdownMenuContent>
                        <DialogTrigger
                          nativeButton={false}
                          render={
                            <DropdownMenuItem
                              variant="destructive"
                              className="cursor-pointer"
                            >
                              <Trash strokeWidth="2" className="w-4 h-4" />
                              Delete
                            </DropdownMenuItem>
                          }
                        ></DialogTrigger>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Delete conversation?</DialogTitle>
                        <DialogDescription className="text-wrap">
                          This will permanently delete {conversation.title}.
                          This action can't be undone.
                        </DialogDescription>
                      </DialogHeader>
                      <DialogFooter>
                        <DialogClose
                          render={<Button variant="outline">Cancel</Button>}
                        />
                        <Button
                          variant="destructive"
                          onClick={() => onDeleteConversation(conversation.id)}
                        >
                          Delete
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </li>
            ))
          ) : (
            <li className="text-sm px-2.5">No conversations yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
