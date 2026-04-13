"use client";

import type { ChatHandle } from "@waniwani/sdk/chat";
import { ChatCard, DARK_THEME, DEFAULT_THEME } from "@waniwani/sdk/chat";
import { useRef } from "react";
import { useTheme } from "./theme-provider";

export function InlineChat() {
  const theme = useTheme();
  const chatRef = useRef<ChatHandle>(null);

  return (
    <ChatCard
      ref={chatRef}
      className="w-full h-full"
      suggestions={{
        initial: [
          "I want to book a ski lesson",
          "What lessons do you offer?",
          "Do you have group lessons?",
        ],
      }}
      title="Sommet Assistant"
      welcomeMessage="Hi! I can help you book ski lessons, check availability, and answer any questions about our programs. How can I help?"
      theme={theme === "dark" ? DARK_THEME : DEFAULT_THEME}
    />
  );
}
