"use client";

import { useState } from "react";
import { StatusCard } from "./components/StatusCard";
import { Charts } from "./components/Charts";
import { ThemeToggle } from "./components/ThemeToggle";
import { SearchBar } from "./components/SearchBar";
import { StationDetail } from "./components/StationDetail";
import { useTransitData } from "./hooks/useTransitData";
import { motion } from "framer-motion";

export default function Home() {
  const { data, isLoading } = useTransitData();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStation, setSelectedStation] = useState<any>(null);

  // Filter stations based on search
  const filteredStations =
    data?.stations?.filter((station: any) =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase()),
    ) || [];

  // Handle station click
  const handleStationClick = (station: any) => {
    setSelectedStation({
      ...station,
      lines: ["BART", "MUNI", "Caltrain"],
      nextArrivals: ["2 min", "5 min", "8 min"],
    });
  };

  return (
    <main className="min-h-screen bg-black text-white p-6 md:p-12 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Bay Area <span className="text-zinc-500">Transit</span>
            </h1>
            <p className="text-zinc-400 mt-1">
              Real-time system status & metrics
              {isLoading && (
                <span className="ml-2 text-xs text-zinc-500">
                  (updating...)
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SearchBar onSearch={setSearchQuery} />
            <ThemeToggle />
          </div>
        </motion.div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatusCard
            title="System Status"
            value={data?.status || "Loading..."}
            color={data?.status === "Operational" ? "#22c55e" : "#ef4444"}
            delay={0.1}
          />
          <StatusCard
            title="Active Trains"
            value={data?.trains || "..."}
            subtitle="in service"
            color="#3b82f6"
            delay={0.2}
          />
          <StatusCard
            title="Ridership Today"
            value={
              data?.ridership ? `${(data.ridership / 1000).toFixed(0)}K` : "..."
            }
            subtitle="estimated"
            color="#f59e0b"
            delay={0.3}
          />
          <StatusCard
            title="Delay Alerts"
            value={data?.delays || 0}
            subtitle={data?.delays === 0 ? "no delays" : "minor delays"}
            color={data?.delays === 0 ? "#22c55e" : "#ef4444"}
            delay={0.4}
          />
        </div>

        {/* Charts */}
        <Charts />

        {/* Routes & Stations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
        >
          {/* Route Status */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Route Status</h3>
            <div className="space-y-3">
              {data?.routes?.map((route: any) => (
                <div
                  key={route.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: route.color }}
                    />
                    <span className="text-white">{route.name}</span>
                  </div>
                  <span
                    className={`text-sm ${route.status === "On time" ? "text-green-400" : "text-red-400"}`}
                  >
                    {route.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Busiest Stations */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Busiest Stations</h3>
            <div className="space-y-3">
              {filteredStations.length > 0 ? (
                filteredStations.map((station: any) => (
                  <button
                    key={station.name}
                    onClick={() => handleStationClick(station)}
                    className="w-full flex items-center justify-between hover:bg-white/5 p-2 rounded-lg transition-colors"
                  >
                    <span className="text-white">{station.name}</span>
                    <span className="text-sm text-zinc-400">
                      {station.ridership} riders
                    </span>
                  </button>
                ))
              ) : (
                <p className="text-zinc-400 text-sm">No stations found</p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-16 pt-6 border-t border-white/5 text-center text-sm text-zinc-500">
          Built with Next.js · Data refreshes every 30 seconds · Data simulated
          for demonstration
          <div className="mt-2 text-xs text-zinc-600">
            Click any station for details · Dark/Light mode supported
          </div>
        </footer>
      </div>

      {/* Station Detail Modal */}
      <StationDetail
        station={selectedStation}
        onClose={() => setSelectedStation(null)}
      />
    </main>
  );
}
