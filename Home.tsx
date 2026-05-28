/**
 * Home Page — Ortodoc Radiologia Chatbot
 * 
 * Design: Clinical Warmth / Organic Modernism
 * - Teal palette with warm accents
 * - DM Serif Display + DM Sans typography
 * - Organic rounded bubbles
 * - Smooth animations with framer-motion
 * - Mobile-first responsive design
 * - Chat pattern background with dental icons
 */

import { useEffect, useRef } from "react";
import { useChatbot } from "@/hooks/useChatbot";
import ChatHeader from "@/components/ChatHeader";
import ChatBubble from "@/components/ChatBubble";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import WelcomeScreen from "@/components/WelcomeScreen";

const PATTERN_URL =
  "https://private-us-east-1.manuscdn.com/sessionFile/5qsUrCDHdyHkYnnTiAPisV/sandbox/fbmOTsHYkP1yiCY1WfVcvC-img-3_1771550627000_na1fn_b3J0b2RvYy1wYXR0ZXJu.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXFzVXJDREhkeUhrWW5uVGlBUGlzVi9zYW5kYm94L2ZibU9Uc0hZa1AxeWlDWTFXZlZjdkMtaW1nLTNfMTc3MTU1MDYyNzAwMF9uYTFmbl9iM0owYjJSdll5MXdZWFIwWlhKdS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=pWHM14aI0vKrNiATmFDwwl-5by~ePCBIwHHSew7qGtfPOSFVht52nnN6O75v6zQLGcxbOmd9Z0xrql9YK5jIoIsuYXGiiYuN0MvFM0sNRbaxldBFYthnoxixFmsFW~6ApCpxWRU8wH1MlRC~-jYoY1SAW0VZQiZUhLM3C~c0p4Bsmw4JNDFnjWSEtofodH6OxisPor0lwiY0grJiA6KdKsjDPnCJ7aPACIc-rlb5uYaA3hr9wyrArk1aW7zoRMeRC7WLIVk9CpAxwD7dRvOpn7pckUea9CGHP52v4JZDomNkBfJgy9264S6fE3HIumfczvsvHSKctR586GFY-078bw__";

export default function Home() {
  const {
    messages,
    isTyping,
    isStarted,
    flowState,
    startConversation,
    handleUserInput,
    handleOptionClick,
    restartConversation,
  } = useChatbot();

  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const isConversationEnded = flowState === "encerrado";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-stone-50 to-amber-50/30 p-2 sm:p-4">
      {/* Chat container — phone-like frame on desktop */}
      <div className="w-full max-w-md h-[calc(100vh-1rem)] sm:h-[700px] flex flex-col bg-white rounded-none sm:rounded-3xl shadow-none sm:shadow-2xl sm:shadow-teal-900/10 overflow-hidden border-0 sm:border sm:border-teal-100">
        {/* Header */}
        <ChatHeader onRestart={restartConversation} />

        {/* Chat area or Welcome screen */}
        {!isStarted ? (
          <WelcomeScreen onStart={startConversation} />
        ) : (
          <>
            {/* Messages area */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto chat-scrollbar py-4 relative"
              style={{
                backgroundImage: `url("${PATTERN_URL}")`,
                backgroundSize: "400px",
                backgroundRepeat: "repeat",
              }}
            >
              {/* Overlay to soften the pattern */}
              <div className="absolute inset-0 bg-gradient-to-b from-stone-50/92 to-stone-50/88 pointer-events-none" />

              <div className="relative z-10">
                {/* Date separator */}
                <div className="flex justify-center mb-4">
                  <span className="text-xs text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
                    Hoje
                  </span>
                </div>

                {messages.map((msg, index) => (
                  <ChatBubble
                    key={msg.id}
                    message={msg}
                    onOptionClick={handleOptionClick}
                    isLastMessage={index === messages.length - 1}
                  />
                ))}

                {isTyping && <TypingIndicator />}

                <div ref={chatEndRef} className="h-2" />
              </div>
            </div>

            {/* Input */}
            <ChatInput
              onSend={handleUserInput}
              disabled={isTyping || isConversationEnded}
              placeholder={
                isConversationEnded
                  ? "Conversa encerrada"
                  : "Digite sua mensagem..."
              }
            />
          </>
        )}
      </div>
    </div>
  );
}
