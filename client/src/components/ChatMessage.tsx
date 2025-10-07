import { Message } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface ChatMessageProps {
  message: Message;
  isOwnMessage: boolean;
  currentUsername: string;
}

export default function ChatMessage({ message, isOwnMessage, currentUsername }: ChatMessageProps) {
  const formattedTime = formatDistanceToNow(message.timestamp, { addSuffix: true });

  return (
    <div
      className={`flex flex-col ${isOwnMessage ? "items-end" : "items-start"} mb-3`}
      data-testid={`message-${message.id}`}
    >
      {!isOwnMessage && (
        <span className="text-xs font-semibold mb-1 px-1 text-foreground" data-testid={`username-${message.id}`}>
          {message.username}
        </span>
      )}
      <div
        className={`max-w-xs md:max-w-md px-4 py-2 ${
          isOwnMessage
            ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
            : "bg-secondary text-secondary-foreground rounded-2xl rounded-tl-sm"
        }`}
        data-testid={`bubble-${message.id}`}
      >
        <p className="text-sm break-words">{message.text}</p>
      </div>
      <span className="text-xs opacity-60 mt-1 px-1" data-testid={`time-${message.id}`}>
        {formattedTime}
      </span>
    </div>
  );
}
