"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { CONVERSATIONS } from "@/data/mockUsers";
import ChatBubble from "@/components/ChatBubble";
import { ChevronLeft, Send, Phone, Video } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function ChatPage() {
  const params = useParams();
  const userId = params.id as string;

  const { matches, conversations } = useAppStore();

  const match = matches.find((u) => u.id === userId);

  const conversation =
    conversations.find((c) => c.userId === userId) ??
    CONVERSATIONS.find((c) => c.userId === userId);

  const [messages, setMessages] = useState(conversation?.messages ?? []);
  const [inputValue, setInputValue] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!match) {
    return (
      <div className="h-full flex items-center justify-center text-white/40 text-sm">
        Match not found
      </div>
    );
  }

  const sendMessage = () => {
    const text = inputValue.trim();
    if (!text) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      senderId: "me",
      text,
      timestamp: "Just now",
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputValue("");

    // Simulate a reply after 1.5s
    setTimeout(() => {
      const replies = [
        "¡Qué interesante! Cuéntame más 😊",
        "Jaja, totalmente de acuerdo!",
        "Haha sí! ¿Y qué más?",
        "Me encanta esa idea ✨",
        "¡Wow, eso suena genial!",
        "😂 ¡No puedo creerlo!",
        "Oye, eso suena divertido 🎉",
      ];
      const reply = {
        id: `msg-${Date.now()}-r`,
        senderId: userId,
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, reply]);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-[#0f0f13]">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 shrink-0">
        <Link
          href="/matches"
          className="text-white/60 hover:text-white transition-colors p-1 -ml-1"
        >
          <ChevronLeft size={22} />
        </Link>
        <img
          src={match.photos[0]}
          alt={match.name}
          className="w-10 h-10 rounded-full object-cover border-2 border-rose-400/50"
        />
        <div className="flex-1 min-w-0">
          <p className="text-white font-semibold text-sm leading-tight">{match.name}</p>
          <p className="text-emerald-400 text-xs">● Online</p>
        </div>
        <div className="flex gap-2">
          <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
            <Phone size={15} />
          </button>
          <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
            <Video size={15} />
          </button>
        </div>
      </div>

      {/* Match banner */}
      <div className="bg-gradient-to-r from-rose-900/30 to-purple-900/30 px-4 py-2 border-b border-white/5 shrink-0">
        <p className="text-center text-white/50 text-xs">
          💕 You matched with{" "}
          <span className="text-rose-300 font-medium">{match.name.split(" ")[0]}</span> — say hello!
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scrollbar-none">
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            text={msg.text}
            timestamp={msg.timestamp}
            isMe={msg.senderId === "me"}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-white/5 shrink-0">
        <div className="flex items-center gap-2 bg-white/5 rounded-2xl border border-white/10 px-4 py-2.5">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Message..."
            className="flex-1 bg-transparent text-white text-sm placeholder-white/25 outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={!inputValue.trim()}
            className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed transition-opacity active:scale-90"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
