/**
 * ChatBubble — Ortodoc Radiologia
 * Design: Clinical Warmth — organic rounded bubbles with warm shadows
 * Bot messages: white with teal accents, left-aligned with avatar
 * User messages: teal gradient, right-aligned
 */

import { motion } from "framer-motion";
import type { ChatMessage, ChatOption } from "@/hooks/useChatbot";

const AVATAR_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC_1771550645265_na1fn_b3J0b2RvYy1hdmF0YXI.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkNfMTc3MTU1MDY0NTI2NV9uYTFmbl9iM0owYjJSdll5MWhkbUYwWVhJLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=f-A3vNFq~PBm6KJEhT6AD~GAlbuvbH2WV9J4Y6RI7RV-mpOwQIKTwT~qO6QaEY5Cd9ZOF-h9rPpUqGqz4aTa4Q~CvBtyL94Kykwma7~IxSaLRCytCUvjanniZ0riJgJNea-zJcwuvNUHOvcj0iRMG273rHdCynArUMe6xiSrNAJDXDE0Pt-gpLeqcDs1Zx67ETzvQ8tNu34U~0gGM-JhHTexV07EN95TXsr2GRBLUGrRQaM4k5wIBn-6zP9fQXqRhKFBzziLdpURmuxQZ0RpO2sre-uGgdD3qhmP4kpuc7jdK~ROjJLRIZ1FSusbCG5tBXZ2Q7oroYBcUqAN0m0sWA__";

interface ChatBubbleProps {
  message: ChatMessage;
  onOptionClick?: (value: string, label: string) => void;
  isLastMessage?: boolean;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderTextWithBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    // Handle newlines
    return part.split("\n").map((line, j, arr) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < arr.length - 1 && <br />}
      </span>
    ));
  });
}

export default function ChatBubble({
  message,
  onOptionClick,
  isLastMessage,
}: ChatBubbleProps) {
  const isBot = message.type === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex ${isBot ? "items-end" : "items-end justify-end"} gap-2.5 px-4 py-1`}
    >
      {isBot && (
        <img
          src={AVATAR_URL}
          alt="Atendente"
          className="w-8 h-8 rounded-full object-cover border-2 border-teal-100 shadow-sm flex-shrink-0"
        />
      )}

      <div className={`max-w-[85%] sm:max-w-[75%] ${isBot ? "" : "order-1"}`}>
        <div
          className={`px-4 py-2.5 text-[15px] leading-relaxed ${
            isBot
              ? "bubble-bot bg-white text-foreground shadow-sm"
              : "bubble-user bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-md"
          }`}
        >
          {renderTextWithBold(message.text)}
        </div>

        <div
          className={`text-[11px] text-muted-foreground mt-1 px-1 ${
            isBot ? "text-left" : "text-right"
          }`}
        >
          {formatTime(message.timestamp)}
        </div>

        {/* Option buttons */}
        {isBot && message.options && isLastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="flex flex-wrap gap-2 mt-2.5"
          >
            {message.options.map((option, index) => (
              <motion.button
                key={option.value}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.1 + index * 0.08,
                  duration: 0.25,
                  ease: "easeOut",
                }}
                onClick={() => onOptionClick?.(option.value, option.label)}
                className="px-3.5 py-2 text-sm font-medium rounded-xl border-2 border-teal-200 bg-teal-50/80 text-teal-700 hover:bg-teal-100 hover:border-teal-300 hover:shadow-sm active:scale-95 transition-all duration-200"
              >
                {option.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
