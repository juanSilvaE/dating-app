"use client";

import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function MatchesPage() {
  const { matches } = useAppStore();

  return (
    <div className="h-full flex flex-col bg-[#0f0f13] overflow-y-auto scrollbar-none">
      {/* Header */}
      <div className="px-5 pt-4 pb-2 shrink-0">
        <h1 className="text-xl font-bold text-white">Matches</h1>
        <p className="text-white/40 text-sm">
          {matches.length} {matches.length === 1 ? "match" : "matches"} — say something!
        </p>
      </div>

      {/* New Matches Row */}
      {matches.length > 0 && (
        <div className="px-4 mb-4 shrink-0">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3 px-1">
            New matches
          </p>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            {matches.map((user, i) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/matches/${user.id}`} className="flex flex-col items-center gap-1.5">
                  <div className="relative">
                    <img
                      src={user.photos[0]}
                      alt={user.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.4)]"
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[#0f0f13]" />
                  </div>
                  <span className="text-white/70 text-xs font-medium w-16 text-center truncate">
                    {user.name.split(" ")[0]}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Conversations List */}
      <div className="px-4 flex-1">
        {matches.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-3 text-center pb-20">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
              <MessageCircle size={28} className="text-white/20" />
            </div>
            <p className="text-white/50 font-medium">No matches yet</p>
            <p className="text-white/25 text-sm">Keep swiping to find your spark!</p>
          </div>
        ) : (
          <>
            <p className="text-white/50 text-xs font-semibold uppercase tracking-wider mb-3 px-1">
              Messages
            </p>
            <div className="flex flex-col gap-1">
              {matches.map((user, i) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={`/matches/${user.id}`}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 active:bg-white/10 transition-colors"
                  >
                    <div className="relative shrink-0">
                      <img
                        src={user.photos[0]}
                        alt={user.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                      <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0f0f13]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-white font-semibold text-sm">{user.name}</span>
                        <span className="text-white/25 text-xs">now</span>
                      </div>
                      <p className="text-white/40 text-xs truncate">{user.bio.slice(0, 45)}…</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
