import { Users } from "lucide-react";

interface ChatHeaderProps {
  onlineCount: number;
}

export default function ChatHeader({ onlineCount }: ChatHeaderProps) {
  return (
    <header className="border-b bg-background p-4 h-16 flex items-center justify-between">
      <h1 className="text-xl font-bold text-foreground">Chat App</h1>
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
        <div className="h-2 w-2 rounded-full bg-status-online" data-testid="status-indicator" />
        <Users className="h-3 w-3" />
        <span className="text-sm font-medium" data-testid="text-online-count">
          {onlineCount} online
        </span>
      </div>
    </header>
  );
}
