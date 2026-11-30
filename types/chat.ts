export type Message = {
  id: number;
  message: string;
  isUser: boolean;
  isError?: boolean;
};

export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
};