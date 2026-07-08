"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Station {
  name: string;
  ridership: string;
  lines: string[];
  nextArrivals: string[];
}

interface StationDetailProps {
  station: Station | null;
  onClose: () => void;
}

export function StationDetail({ station, onClose }: StationDetailProps) {
  if (!station) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          className="bg-zinc-900 rounded-2xl p-8 max-w-md w-full border border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-white">{station.name}</h2>
            <button
              onClick={onClose}
              className="text-zinc-400 hover:text-white text-xl"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-zinc-400">Daily ridership</p>
              <p className="text-2xl font-bold text-white">
                {station.ridership}
              </p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">Lines</p>
              <div className="flex gap-2 mt-1">
                {station.lines.map((line) => (
                  <span
                    key={line}
                    className="px-3 py-1 text-xs rounded-full bg-white/10 text-white border border-white/10"
                  >
                    {line}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-zinc-400">Next arrivals</p>
              <div className="flex gap-2 mt-1">
                {station.nextArrivals.map((time, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-white/5 rounded text-white"
                  >
                    {time}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
