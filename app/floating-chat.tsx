"use client";

import type { ChatHandle } from "@waniwani/sdk/chat";
import { ChatCard, DARK_THEME, DEFAULT_THEME } from "@waniwani/sdk/chat";
import { useRef, useEffect } from "react";
import { useTheme } from "./theme-provider";

export function FloatingChat({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  const theme = useTheme();
  const chatRef = useRef<ChatHandle>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onToggle();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onToggle]);

  return (
    <>
      {/* Chat Panel */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[400px] h-[600px] max-h-[calc(100vh-6rem)] transition-all duration-300 origin-bottom-right ${
          open
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-gray-200 bg-white">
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
            title="Alpic Assistant"
            welcomeMessage="Hi! I can help you book ski lessons, check availability, and answer any questions about our programs. How can I help?"
            theme={theme === "dark" ? DARK_THEME : DEFAULT_THEME}
          />
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          open
            ? "scale-0 opacity-0"
            : "scale-100 opacity-100 bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30 hover:shadow-blue-600/40"
        }`}
        aria-label="Open chat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"
          />
        </svg>
      </button>

      {/* Close button (visible when chat is open) */}
      {open && (
        <button
          onClick={onToggle}
          className="fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full bg-gray-900 text-white shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
          aria-label="Close chat"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </>
  );
}
