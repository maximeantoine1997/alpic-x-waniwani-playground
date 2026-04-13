"use client";

import type { ChatHandle } from "@waniwani/sdk/chat";
import { ChatCard, DARK_THEME, DEFAULT_THEME } from "@waniwani/sdk/chat";
import { useRef } from "react";
import { useTheme } from "./theme-provider";

export function PlaygroundClient() {
  const theme = useTheme();
  const chatRef = useRef<ChatHandle>(null);

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-[#181818]">
      <ChatCard
        className="w-full h-full"
        ref={chatRef}
        suggestions={{ initial: ["I want to book a ski lesson"] }}
        title="Alpic Playground"
        welcomeMessage="Hi! How can I help you today?"
        theme={theme === "dark" ? DARK_THEME : DEFAULT_THEME}
    />
  </div>
);
}
