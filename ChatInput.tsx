/**
 * ChatInput — Ortodoc Radiologia
 * Design: Clinical Warmth — clean input bar with send button
 */

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { motion } from "framer-motion";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function ChatInput({
  onSend,
  disabled = false,
  placeholder = "Digite sua mensagem...",
}: ChatInputProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (!disabled) {
      inputRef.current?.focus();
    }
  }, [disabled]);

  return (
    <div className="bg-white border-t border-teal-100 px-3 py-3 shadow-[0_-2px_12px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-2 max-w-3xl mx-auto">
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            className="w-full px-4 py-2.5 rounded-2xl bg-gray-50 border border-teal-100 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-teal-300 focus:border-teal-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </div>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={!text.trim() || disabled}
          className="p-2.5 rounded-full bg-teal-600 text-white shadow-md hover:bg-teal-700 active:bg-teal-800 transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-teal-600"
        >
          <Send className="w-4.5 h-4.5" />
        </motion.button>
      </div>
    </div>
  );
}
