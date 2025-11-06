import { User } from "lucide-react";
import { Message as MessageType } from "@/types";

interface MessageProps {
  message: MessageType;
  index: number;
}

const Message = ({ message, index }: MessageProps) => {
  const getUserColor = (sender: string) => {
    if (sender === "You") return "bg-primary text-primary-foreground";
    if (sender === "Alice") return "bg-secondary text-secondary-foreground";
    return "bg-muted text-muted-foreground";
  };

  const isOwnMessage = (sender: string) => sender === "You";

  return (
    <div
      className={`flex ${isOwnMessage(message.sender) ? "justify-end" : "justify-start"} animate-slide-in`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className={`max-w-[70%] ${isOwnMessage(message.sender) ? "order-2" : "order-1"}`}>
        <div className="flex items-center gap-2 mb-1">
          {!isOwnMessage(message.sender) && (
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-primary" />
            </div>
          )}
          <span className="text-xs font-medium text-muted-foreground">
            {message.sender}
          </span>
        </div>
        <div
          className={`${getUserColor(message.sender)} rounded-lg p-3 shadow-sm`}
        >
          <p className="text-sm">{message.text}</p>
        </div>
        <div className="text-xs text-muted-foreground mt-1 px-2">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default Message;
