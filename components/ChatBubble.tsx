interface ChatBubbleProps {
  text: string;
  timestamp: string;
  isMe: boolean;
}

export default function ChatBubble({ text, timestamp, isMe }: ChatBubbleProps) {
  return (
    <div className={`flex flex-col ${isMe ? "items-end" : "items-start"} gap-0.5`}>
      <div
        className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-snug ${
          isMe
            ? "bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-br-md"
            : "bg-white/10 text-white/90 rounded-bl-md border border-white/10"
        }`}
      >
        {text}
      </div>
      <span className="text-white/25 text-[10px] px-1">{timestamp}</span>
    </div>
  );
}
