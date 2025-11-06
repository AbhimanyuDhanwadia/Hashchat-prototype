import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, User } from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: number;
  text: string;
  sender: "You" | "Alice" | "Bob";
  timestamp: Date;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hey! Welcome to HashChat!", sender: "Alice", timestamp: new Date() },
    { id: 2, text: "This is a demo of our chat interface.", sender: "Bob", timestamp: new Date() },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }

    const message: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: "You",
      timestamp: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage("");
    
    // Simulate a response from Alice or Bob
    setTimeout(() => {
      const responders = ["Alice", "Bob"];
      const randomResponder = responders[Math.floor(Math.random() * responders.length)] as "Alice" | "Bob";
      const responses = [
        "That's interesting!",
        "I see what you mean.",
        "Thanks for sharing!",
        "Got it!",
        "Nice!",
      ];
      
      const response: Message = {
        id: messages.length + 2,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: randomResponder,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, response]);
    }, 1000 + Math.random() * 2000);
  };

  const getUserColor = (sender: string) => {
    if (sender === "You") return "bg-primary text-primary-foreground";
    if (sender === "Alice") return "bg-secondary text-secondary-foreground";
    return "bg-muted text-muted-foreground";
  };

  const isOwnMessage = (sender: string) => sender === "You";

  return (
    <div className="h-[calc(100vh-8rem)] flex">
      {/* Users Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-4 hidden md:block">
        <h2 className="text-lg font-semibold mb-4 text-foreground">Users</h2>
        <div className="space-y-2">
          {["You", "Alice", "Bob"].map((user) => (
            <div
              key={user}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-medium text-foreground">{user}</div>
                <div className="text-xs text-muted-foreground">
                  {user === "You" ? "You" : "Online"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Chat Header */}
        <div className="bg-card border-b border-border p-4">
          <h2 className="text-lg font-semibold text-foreground">General Chat</h2>
          <p className="text-sm text-muted-foreground">3 members online</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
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
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={handleSendMessage} className="bg-card border-t border-border p-4">
          <div className="flex gap-2">
            <Input
              type="text"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1 bg-background"
            />
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Chat;
