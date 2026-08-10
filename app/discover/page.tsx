"use client";

import { useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import SwipeCard from "@/components/SwipeCard";
import MatchModal from "@/components/MatchModal";
import { X, Heart, Star, RefreshCw, Zap, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function DiscoverPage() {
  const {
    swipeQueue,
    matchedUser,
    isPremium,
    activePlan,
    likeUser,
    dislikeUser,
    dismissMatchModal,
    resetApp,
    openPaymentModal,
  } = useAppStore();

  const topUser = swipeQueue[swipeQueue.length - 1];
  const nextUser = swipeQueue[swipeQueue.length - 2];

  const handleLike = useCallback(() => {
    if (topUser) likeUser(topUser);
  }, [topUser, likeUser]);

  const handleDislike = useCallback(() => {
    if (topUser) dislikeUser(topUser);
  }, [topUser, dislikeUser]);

  return (
    <div className="h-full flex flex-col bg-[#0f0f13]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="text-2xl font-black bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
            Spark
          </span>
          <span className="text-rose-400 text-xl">✦</span>
        </div>

        {/* Premium Upgrade Button or Active Badge */}
        {isPremium ? (
          <div className="flex items-center gap-1.5 bg-gradient-to-r from-rose-500/20 to-purple-500/20 border border-rose-500/30 text-rose-300 text-xs px-2.5 py-1 rounded-full font-bold">
            <Sparkles size={12} className="text-rose-400" />
            <span>{activePlan || "Premium"}</span>
          </div>
        ) : (
          <button
            onClick={() => openPaymentModal("Spark Premium")}
            className="flex items-center gap-1 bg-gradient-to-r from-amber-400 to-rose-500 text-black font-extrabold text-[11px] px-3 py-1 rounded-full shadow-md active:scale-95 transition-transform"
          >
            <Zap size={12} fill="black" />
            <span>GET PREMIUM</span>
          </button>
        )}
      </div>

      {/* Card Stack */}
      <div className="flex-1 relative px-4 pb-2">
        {swipeQueue.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
              <Star size={36} className="text-white/20" />
            </div>
            <div>
              <p className="text-white/60 font-medium">No more profiles</p>
              <p className="text-white/30 text-sm mt-1">You&apos;ve seen everyone nearby</p>
            </div>
            <button
              onClick={resetApp}
              className="flex items-center gap-2 mt-2 bg-white/10 hover:bg-white/15 text-white/70 px-5 py-2.5 rounded-2xl text-sm font-medium transition-colors border border-white/10"
            >
              <RefreshCw size={15} />
              Start over
            </button>
          </div>
        ) : (
          <div className="relative h-full">
            {/* Background card (next user) */}
            {nextUser && (
              <motion.div
                key={`bg-${nextUser.id}`}
                className="absolute inset-0 rounded-3xl overflow-hidden"
                style={{ scale: 0.95, zIndex: 0 }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${nextUser.photos[0]})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </motion.div>
            )}

            {/* Top swipeable card */}
            <AnimatePresence>
              {topUser && (
                <SwipeCard
                  key={topUser.id}
                  user={topUser}
                  onLike={handleLike}
                  onDislike={handleDislike}
                  isTop={true}
                />
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Action buttons */}
      {swipeQueue.length > 0 && (
        <div className="flex items-center justify-center gap-5 py-3 shrink-0">
          <button
            onClick={handleDislike}
            className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-rose-400 shadow-lg active:scale-90 transition-transform hover:bg-rose-500/10 hover:border-rose-500/30"
          >
            <X size={26} strokeWidth={2.5} />
          </button>

          <button
            onClick={() => openPaymentModal("Spark Gold")}
            title="Super Like — Premium feature"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 active:scale-90 transition-transform hover:bg-blue-500/10"
          >
            <Star size={18} />
          </button>

          <button
            onClick={handleLike}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/30 active:scale-90 transition-transform hover:shadow-rose-500/50"
          >
            <Heart size={26} fill="white" />
          </button>
        </div>
      )}

      {/* Match modal */}
      <MatchModal user={matchedUser} onDismiss={dismissMatchModal} />
    </div>
  );
}
