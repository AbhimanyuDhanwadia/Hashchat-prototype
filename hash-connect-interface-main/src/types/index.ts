export interface Message {
  id: number;
  text: string;
  sender: "You" | "Alice" | "Bob";
  timestamp: Date;
}

export interface User {
  name: string;
  status: "Online" | "Offline";
}
