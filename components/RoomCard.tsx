"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Room } from "@/data/rooms";

type Props = {
  room: Room;
  index?: number;
};

export default function RoomCard({ room, index = 0 }: Props) {
  return (
    <motion.div
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex flex-col bg-white border border-[#F0E8DE] overflow-hidden"
      style={{ borderBottom: "2px solid transparent", transition: "border-bottom-color 200ms ease" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderBottomColor = "#BFA06A";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderBottomColor = "transparent";
      }}
    >
      {/* Image area */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          priority={index < 2}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        {/* Badge */}
        <div className="absolute top-4 left-4">
          <span className="font-ui text-[10px] font-medium tracking-[0.18em] uppercase px-3 py-1.5 border border-[#BFA06A] text-[#BFA06A] bg-black/30 backdrop-blur-sm">
            {room.badge}
          </span>
        </div>

        {/* Hover bottom strip */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#BFA06A] py-3 px-5 flex items-center justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-200 ease-out">
          <span className="font-ui text-[10px] tracking-[0.25em] uppercase text-[#1A1714] font-medium">
            View Room
          </span>
          <span className="font-ui text-[10px] text-[#1A1714]">-&gt;</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 pb-7">
        <div className="mb-1 relative">
          <h3
            className="font-display font-normal text-[#1A1714] leading-tight inline-block"
            style={{ fontSize: "26px", letterSpacing: "0.04em" }}
          >
            {room.name}
          </h3>
          <div className="h-px bg-[#BFA06A] w-0 group-hover:w-full transition-all duration-300 ease-out" />
        </div>

        <p className="font-body text-[13px] text-[#7A6E63] mt-2 mb-3" style={{ fontStyle: "italic", fontWeight: 400 }}>
          {room.tagline}
        </p>

        {/* Pricing */}
        <div className="mb-3">
          <p className="font-body text-[17px] text-[#1A1714]" style={{ fontWeight: 400 }}>
            From {room.priceNight} / night
          </p>
          <p
            className="font-ui uppercase text-[#7A6E63]"
            style={{ fontSize: "11px", fontWeight: 300, letterSpacing: "0.18em" }}
          >
            Monthly from {room.priceMonthly}
          </p>
        </div>

        <p className="font-body text-[13px] text-[#2C2820] leading-[1.7] flex-1" style={{ fontWeight: 400 }}>
          {room.shortDesc}
        </p>

        <div className="mt-5 pt-5 border-t border-[#F5EFE6] flex items-center justify-end">
          <Link
            href={`/rooms/${room.slug}`}
            className="font-ui text-[10px] tracking-[0.18em] uppercase text-[#1A1714] border-b border-[#1A1714]/30 pb-0.5 hover:text-[#BFA06A] hover:border-[#BFA06A] transition-all duration-200"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
