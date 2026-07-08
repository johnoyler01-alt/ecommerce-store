"use client";

import useSWR from "swr";
import { useState, useEffect } from "react";

const fetcher = () => {
  // Simulated API call
  return {
    status: "Operational",
    trains: Math.floor(140 + Math.random() * 20),
    ridership: Math.floor(800000 + Math.random() * 100000),
    delays: Math.floor(Math.random() * 5),
    routes: [
      {
        name: "BART",
        status: Math.random() > 0.2 ? "On time" : "Delays",
        color: "#f97316",
      },
      {
        name: "MUNI",
        status: Math.random() > 0.4 ? "On time" : "Delays",
        color: "#ef4444",
      },
      {
        name: "Caltrain",
        status: Math.random() > 0.3 ? "On time" : "Delays",
        color: "#3b82f6",
      },
      {
        name: "VTA",
        status: Math.random() > 0.2 ? "On time" : "Delays",
        color: "#22c55e",
      },
    ],
    stations: [
      {
        name: "Montgomery St",
        ridership: `${(11 + Math.random() * 3).toFixed(1)}K`,
      },
      {
        name: "Embarcadero",
        ridership: `${(10 + Math.random() * 3).toFixed(1)}K`,
      },
      {
        name: "Powell St",
        ridership: `${(9 + Math.random() * 2).toFixed(1)}K`,
      },
      {
        name: "Civic Center",
        ridership: `${(7 + Math.random() * 2).toFixed(1)}K`,
      },
    ],
  };
};

export function useTransitData() {
  const { data, error, mutate } = useSWR("transit-data", fetcher, {
    refreshInterval: 30000, // Update every 30 seconds
    fallbackData: {
      status: "Operational",
      trains: 142,
      ridership: 847000,
      delays: 3,
      routes: [
        { name: "BART", status: "On time", color: "#f97316" },
        { name: "MUNI", status: "Delays", color: "#ef4444" },
        { name: "Caltrain", status: "On time", color: "#3b82f6" },
        { name: "VTA", status: "On time", color: "#22c55e" },
      ],
      stations: [
        { name: "Montgomery St", ridership: "12.4K" },
        { name: "Embarcadero", ridership: "11.8K" },
        { name: "Powell St", ridership: "10.2K" },
        { name: "Civic Center", ridership: "8.7K" },
      ],
    },
  });

  return {
    data,
    isLoading: !error && !data,
    isError: error,
    mutate,
  };
}
