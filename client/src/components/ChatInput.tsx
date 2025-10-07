import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Send, X } from "lucide-react";
import EmojiPicker from "./EmojiPicker";
import { Message } from "@shared/schema";

interface ChatInputProps {
  onSendMessage: (text: string, replyTo?: { id: string; username: string; text: string }) => void;
  disabled?: boolean;
  replyingTo?: Message | null;
  onCancelReply?: () => void;
}

export default function ChatInput({ onSendMessage, disabled = false, replyingTo, onCancelReply }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      const replyData = replyingTo ? {
        id: replyingTo.id,
        username: replyingTo.username,
        text: replyingTo.text,
      } : undefined;
      
      onSendMessage(message.trim(), replyData);
      setMessage("");
      onCancelReply?.();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    } else if (e.key === "Escape" && replyingTo) {
      onCancelReply?.();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    const input = inputRef.current;
    if (input) {
      const cursorPosition = input.selectionStart || message.length;
      const newMessage = 
        message.slice(0, cursorPosition) + emoji + message.slice(cursorPosition);
      setMessage(newMessage);
      
      setTimeout(() => {
        input.focus();
        input.setSelectionRange(cursorPosition + emoji.length, cursorPosition + emoji.length);
      }, 0);
    } else {
      setMessage(message + emoji);
    }
  };

  return (
    <div className="border-t bg-background">
      {replyingTo && (
        <div className="px-4 pt-3 pb-2 flex items-center gap-2 bg-muted/30" data-testid="reply-banner">
          <div className="flex-1 border-l-2 border-primary pl-3">
            <div className="text-xs font-semibold text-foreground">Replying to {replyingTo.username}</div>
            <div className="text-xs text-muted-foreground truncate">{replyingTo.text}</div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={onCancelReply}
            data-testid="button-cancel-reply"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )}
      <form onSubmit={handleSubmit} className="p-4">
        <div className="flex gap-2 items-center">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={replyingTo ? "Type your reply..." : "Type a message..."}
            disabled={disabled}
            className="flex-1 px-4 py-3 bg-secondary text-foreground rounded-md border-0 focus:outline-none focus:ring-2 focus:ring-primary"
            data-testid="input-message"
          />
          <EmojiPicker onEmojiSelect={handleEmojiSelect} />
          <Button
            type="submit"
            size="icon"
            disabled={!message.trim() || disabled}
            data-testid="button-send"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
