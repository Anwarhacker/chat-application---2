import { ChatUser } from "@shared/schema";
import { Users } from "lucide-react";

interface UserListProps {
  users: ChatUser[];
  currentUserId: string;
}

export default function UserList({ users, currentUserId }: UserListProps) {
  return (
    <div className="border-l bg-background h-full w-64 hidden md:block">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4" />
          <h3 className="font-semibold text-sm">Online ({users.length})</h3>
        </div>
      </div>
      <div className="p-4 space-y-2" data-testid="user-list">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 p-2 rounded-md hover-elevate"
            data-testid={`user-${user.id}`}
          >
            <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 flex items-center gap-2">
              <span className="text-sm font-medium">
                {user.id === currentUserId ? `${user.username} (You)` : user.username}
              </span>
              <div className="h-2 w-2 rounded-full bg-status-online" data-testid={`status-${user.id}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
