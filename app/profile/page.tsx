"use client";

import { ME } from "@/data/mockUsers";
import { useAppStore } from "@/lib/store";
import { MapPin, Briefcase, Settings, Edit3, Heart, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { matches, likedUsers } = useAppStore();

  const stats = [
    { label: "Matches", value: matches.length, color: "text-rose-400" },
    { label: "Liked", value: likedUsers.length, color: "text-yellow-400" },
    { label: "Score", value: "9.2", color: "text-emerald-400" },
  ];

  return (
    <div className="h-full flex flex-col bg-[#0f0f13] overflow-y-auto scrollbar-none">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 shrink-0">
        <h1 className="text-xl font-bold text-white">Profile</h1>
        <button className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors border border-white/10">
          <Settings size={17} />
        </button>
      </div>

      {/* Profile card */}
      <div className="px-4 mb-4 shrink-0">
        <div className="relative rounded-3xl overflow-hidden h-72">
          <img
            src={ME.photos[0]}
            alt={ME.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

          {/* Edit button */}
          <button className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/80 border border-white/20">
            <Edit3 size={16} />
          </button>

          {/* User info overlay */}
          <div className="absolute bottom-0 inset-x-0 p-4">
            <div className="flex items-end gap-2 mb-1">
              <h2 className="text-white text-xl font-bold">{ME.name}</h2>
              <span className="text-white/60 text-lg font-light mb-0.5">{ME.age}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1">
              <Briefcase size={11} />
              <span>{ME.occupation}</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/60 text-xs">
              <MapPin size={11} />
              <span>{ME.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="px-4 mb-4 shrink-0">
        <div className="flex gap-3">
          {stats.map(({ label, value, color }) => (
            <div
              key={label}
              className="flex-1 bg-white/5 rounded-2xl p-3 text-center border border-white/5"
            >
              <div className={`text-xl font-bold ${color}`}>{value}</div>
              <div className="text-white/40 text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div className="px-4 mb-4 shrink-0">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider">
              About me
            </h3>
            <button className="text-rose-400 text-xs">Edit</button>
          </div>
          <p className="text-white/60 text-sm leading-relaxed">{ME.bio}</p>
        </div>
      </div>

      {/* Interests */}
      <div className="px-4 mb-4 shrink-0">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white/70 text-xs font-semibold uppercase tracking-wider">
              Interests
            </h3>
            <button className="text-rose-400 text-xs">Edit</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {ME.interests.map((interest) => (
              <span
                key={interest}
                className="bg-rose-500/15 text-rose-300 text-xs px-3 py-1.5 rounded-full border border-rose-500/20 font-medium"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Boost button */}
      <div className="px-4 pb-4 shrink-0">
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2"
        >
          ⚡ Boost my profile
        </motion.button>
      </div>
    </div>
  );
}
