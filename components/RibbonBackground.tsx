"use client";

import { motion } from "framer-motion";

export function RibbonBackground({
  className = "",
  linesCount = 24,
}: {
  className?: string;
  linesCount?: number;
}) {
  return (
    <div
      className={`fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 opacity-[0.12] ${className}`}
    >
      <svg
        viewBox="0 0 1440 900"
        className="absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="none"
      >
        {Array.from({ length: linesCount }).map((_, i) => {
          const startY = 650 + i * 14;
          const cp1X = 400 + i * 12;
          const cp1Y = startY - 70 + i * 2;
          const cp2X = 1000 - i * 8;
          const endY = 250 + i * 22;
          const cp2Y = endY + 70 - i * 2;

          const d = `M -150 ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, 1600 ${endY}`;

          const colors = [
            "stroke-orange-500",
            "stroke-red-500",
            "stroke-black dark:stroke-white",
            "stroke-white dark:stroke-black",
            "stroke-gray-500",
          ];
          const strokeColor = colors[i % colors.length];

          return (
            <g key={i}>
              {/* Main faint track */}
              <path
                d={d}
                fill="none"
                className={`${strokeColor} opacity-20`}
                strokeWidth="1.5"
              />
              {/* Glowing segment sliding along the track */}
              <motion.path
                d={d}
                fill="none"
                className={`${strokeColor} opacity-80`}
                strokeWidth="2.5"
                strokeDasharray="180 2400"
                initial={{ strokeDashoffset: 2580 }}
                animate={{ strokeDashoffset: -180 }}
                transition={{
                  duration: 7 + (i % 4) * 1.5,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.25,
                }}
              />
            </g>
          );
        })}
      </svg>
      {/* Subtle Glow for depth across full screen */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[180px]" />
    </div>
  );
}
