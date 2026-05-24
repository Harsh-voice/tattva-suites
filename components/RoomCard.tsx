"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Room } from "@/data/rooms";

type Props = {
  room: Room;
  index?: number;
};

const BADGE_STYLES: Record<Room["badgeVariant"], string> = {
  gold: "bg-[#BFA06A] text-[#1A1714]",
  cream: "bg-[#F5EFE6] text-[#7A6E63] border border-[#E8DDD0]",
  dark: "bg-[#1A1714] text-[#D4B88A]",
};

const PLACEHOLDER_COLORS = [
  "from-[#2C2820] to-[#1A1714]",
  "from-[#1A1714] to-[#2C2820]",
  "from-[#2C2820] to-[#3D352C]",
  "from-[#1A1714] to-[#2C2820]",
];

export default function RoomCard({ room, index = 0 }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col bg-white border border-[#F0E8DE] overflow-hidden"
    >
      {/* Image placeholder */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <div
          className={`w-full h-full bg-gradient-to-br ${
            PLACEHOLDER_COLORS[index % PLACEHOLDER_COLORS.length]
          } flex items-end p-6 transition-transform duration-500 group-hover:scale-105`}
        >
          <div className="text-[#BFA06A] font-cormorant text-4xl font-light opacity-30 select-none">
            {room.name.charAt(0)}
          </div>
        </div>
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span
            className={`font-dm text-[11px] font-medium tracking-[0.12em] uppercase px-3 py-1 ${
              BADGE_STYLES[room.badgeVariant]
            }`}
          >
            {room.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-cormorant text-2xl font-bold text-[#1A1714] leading-tight">
          {room.name}
        </h3>
        <p className="font-dm text-sm text-[#7A6E63] mt-1 mb-4 italic">
          {room.tagline}
        </p>
        <p className="font-dm text-sm text-[#2C2820] leading-relaxed flex-1">
          {room.shortDesc}
        </p>

        <div className="mt-5 pt-5 border-t border-[#F5EFE6] flex items-center justify-between">
          <div>
            <span className="font-dm text-[11px] text-[#7A6E63] tracking-widest uppercase">
              Availability
            </span>
            <p className="font-cormorant text-xl font-bold text-[#BFA06A] leading-tight">
              {room.units} units
            </p>
          </div>
          <Link
            href={`/rooms/${room.slug}`}
            className="flex items-center gap-2 font-dm text-sm font-medium text-[#1A1714] border border-[#1A1714] px-4 py-2.5 hover:bg-[#1A1714] hover:text-white transition-all duration-200 group/btn"
          >
            View Room
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover/btn:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
