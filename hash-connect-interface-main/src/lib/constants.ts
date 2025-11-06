export const USERS = ["You", "Alice", "Bob"] as const;

export const RESPONSES = [
  "That's interesting!",
  "I see what you mean.",
  "Thanks for sharing!",
  "Got it!",
  "Nice!",
] as const;

export const INITIAL_MESSAGES = [
  { id: 1, text: "Hey! Welcome to HashChat!", sender: "Alice" as const, timestamp: new Date() },
  { id: 2, text: "This is a demo of our chat interface.", sender: "Bob" as const, timestamp: new Date() },
];
