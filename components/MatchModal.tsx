"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User } from "@/data/mockUsers";
import { X } from "lucide-react";
import Link from "next/link";

interface MatchModalProps {
  user: User | null;
  onDismiss: () => void;
}

export default function MatchModal({ user, onDismiss }: MatchModalProps) {
  return (
    <AnimatePresence>
      {user && (
        <motion.div
          key="match-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-rose-950/95 via-purple-950/95 to-black/95 backdrop-blur-sm"
        >
          {/* Sparkles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.random() * 400 - 200,
                  y: Math.random() * 800 - 400,
                }}
                transition={{
                  duration: 1.5 + Math.random(),
                  delay: Math.random() * 0.5,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 2,
                }}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-rose-300"
              />
            ))}
          </div>

          {/* Close */}
          <button
            onClick={onDismiss}
            className="absolute top-5 right-5 text-white/40 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          {/* Title */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
            className="text-center mb-8"
          >
            <p className="text-white/60 text-sm font-medium tracking-widest uppercase mb-1">
              It&apos;s a
            </p>
            <h1 className="text-5xl font-black bg-gradient-to-r from-rose-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Match!
            </h1>
            <p className="text-white/50 text-sm mt-2">
              You and <span className="text-white/80 font-medium">{user.name}</span> liked each
              other
            </p>
          </motion.div>

          {/* Avatar pair */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            className="flex items-center gap-4 mb-12"
          >
            <img
              src="https://picsum.photos/seed/alex/200/200"
              alt="You"
              className="w-28 h-28 rounded-full object-cover border-4 border-rose-400 shadow-[0_0_20px_rgba(251,113,133,0.5)]"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-3xl"
            >
              💕
            </motion.div>
            <img
              src={user.photos[0]}
              alt={user.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-purple-400 shadow-[0_0_20px_rgba(167,139,250,0.5)]"
            />
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex flex-col gap-3 w-full px-8"
          >
            <Link
              href={`/matches/${user.id}`}
              onClick={onDismiss}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-rose-500/30 active:scale-95 transition-transform"
            >
              💬 Send a message
            </Link>
            <button
              onClick={onDismiss}
              className="text-white/40 text-sm font-medium py-2 hover:text-white/70 transition-colors"
            >
              Keep swiping
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
