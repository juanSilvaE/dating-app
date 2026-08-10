"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, PanInfo } from "framer-motion";
import { User } from "@/data/mockUsers";
import { MapPin, Briefcase } from "lucide-react";

interface SwipeCardProps {
  user: User;
  onLike: () => void;
  onDislike: () => void;
  isTop: boolean;
}

export default function SwipeCard({ user, onLike, onDislike, isTop }: SwipeCardProps) {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  const likeOpacity = useTransform(x, [0, 80], [0, 1]);
  const nopeOpacity = useTransform(x, [-80, 0], [1, 0]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      onLike();
    } else if (info.offset.x < -100) {
      onDislike();
    }
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentPhoto < user.photos.length - 1) setCurrentPhoto((p) => p + 1);
  };
  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentPhoto > 0) setCurrentPhoto((p) => p - 1);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ x, rotate, opacity }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.03, cursor: "grabbing" }}
      className="absolute inset-0 rounded-3xl overflow-hidden select-none touch-none"
    >
      {/* Background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-300"
        style={{ backgroundImage: `url(${user.photos[currentPhoto]})` }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      {/* Photo tap zones */}
      {user.photos.length > 1 && (
        <>
          <div className="absolute inset-y-0 left-0 w-1/2 z-10" onClick={prevPhoto} />
          <div className="absolute inset-y-0 right-0 w-1/2 z-10" onClick={nextPhoto} />
        </>
      )}

      {/* Photo dots */}
      {user.photos.length > 1 && (
        <div className="absolute top-3 inset-x-3 flex gap-1.5 z-20">
          {user.photos.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i === currentPhoto ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}

      {/* LIKE badge */}
      <motion.div
        style={{ opacity: likeOpacity }}
        className="absolute top-12 left-6 z-20 border-4 border-emerald-400 rounded-xl px-3 py-1 rotate-[-20deg]"
      >
        <span className="text-emerald-400 font-black text-3xl tracking-widest">LIKE</span>
      </motion.div>

      {/* NOPE badge */}
      <motion.div
        style={{ opacity: nopeOpacity }}
        className="absolute top-12 right-6 z-20 border-4 border-rose-400 rounded-xl px-3 py-1 rotate-[20deg]"
      >
        <span className="text-rose-400 font-black text-3xl tracking-widest">NOPE</span>
      </motion.div>

      {/* User info */}
      <div className="absolute bottom-0 inset-x-0 p-5 z-20">
        <div className="flex items-end gap-2 mb-1">
          <h2 className="text-white text-2xl font-bold">{user.name}</h2>
          <span className="text-white/70 text-xl font-light mb-0.5">{user.age}</span>
        </div>

        <div className="flex items-center gap-1.5 text-white/60 text-sm mb-1">
          <Briefcase size={13} />
          <span>{user.occupation}</span>
        </div>
        <div className="flex items-center gap-1.5 text-white/60 text-sm mb-3">
          <MapPin size={13} />
          <span>{user.location}</span>
        </div>

        <p className="text-white/80 text-sm leading-snug line-clamp-2">{user.bio}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {user.interests.slice(0, 3).map((interest) => (
            <span
              key={interest}
              className="bg-white/15 backdrop-blur-sm text-white/80 text-xs px-2.5 py-1 rounded-full border border-white/10"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
