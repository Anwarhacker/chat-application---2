import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  const message = {
    id: '1',
    username: 'Alice',
    text: 'Hey there! How are you doing?',
    timestamp: Date.now() - 300000,
  };

  return (
    <div className="p-4 space-y-4 bg-background">
      <ChatMessage message={message} isOwnMessage={false} currentUsername="You" />
      <ChatMessage 
        message={{ ...message, id: '2', username: 'You', text: 'I\'m doing great, thanks for asking!' }} 
        isOwnMessage={true} 
        currentUsername="You" 
      />
    </div>
  );
}
