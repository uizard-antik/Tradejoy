"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface SectorData {
  name: string
  gainers: number
  unchanged: number
  losers: number
}

const DEFAULT_SECTORS: SectorData[] = [
  { name: "Bank", gainers: 24, unchanged: 6, losers: 4 },
  { name: "Pharma", gainers: 18, unchanged: 8, losers: 6 },
  { name: "Engineering", gainers: 22, unchanged: 10, losers: 8 },
  { name: "Fuel & Power", gainers: 15, unchanged: 5, losers: 3 },
  { name: "Food & Allied", gainers: 12, unchanged: 4, losers: 5 },
  { name: "Textile", gainers: 28, unchanged: 14, losers: 16 },
  { name: "Fin. Inst.", gainers: 14, unchanged: 6, losers: 3 },
  { name: "IT Sector", gainers: 9, unchanged: 2, losers: 1 },
]

interface MarketSectorOverviewProps {
  gainers?: number
  unchanged?: number
  losers?: number
  sectors?: SectorData[]
}

export function MarketSectorOverview({
  gainers = 214,
  unchanged = 68,
  losers = 102,
  sectors = DEFAULT_SECTORS,
}: MarketSectorOverviewProps) {
  const [activeTab, setActiveTab] = React.useState<"market" | "sector">("market")

  const total = gainers + unchanged + losers
  const gainerPct = (gainers / total) * 100
  const unchangedPct = (unchanged / total) * 100
  const loserPct = (losers / total) * 100

  // SVG Donut calculations (Circumference of r=40 is 2 * PI * 40 = ~251.32)
  const radius = 38
  const circumference = 2 * Math.PI * radius

  const gainerStroke = (gainerPct / 100) * circumference
  const unchangedStroke = (unchangedPct / 100) * circumference
  const loserStroke = (loserPct / 100) * circumference

  const gainerOffset = 0
  const unchangedOffset = -gainerStroke
  const loserOffset = -(gainerStroke + unchangedStroke)

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-4 sm:p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header with Title Tabs */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-2.5">
        {/* Tab Buttons */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab("market")}
            className={`relative pb-1 font-bold transition-all ${
              activeTab === "market"
                ? "text-[#1B867F] dark:text-[#b7ff64]"
                : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
            }`}
          >
            Market Overview
            {activeTab === "market" && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sector")}
            className={`relative pb-1 font-bold transition-all ${
              activeTab === "sector"
                ? "text-[#1B867F] dark:text-[#b7ff64]"
                : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
            }`}
          >
            Sector Overview
            {activeTab === "sector" && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
            )}
          </button>
        </div>

        {/* Info Tooltip */}
        <Tooltip>
          <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
            <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={6}>
            {activeTab === "market"
              ? "Breakdown of advancing, unchanged, and declining securities across DSE"
              : "Market breadth and adv/dec distribution broken down by key DSE sectors"}
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Tab 1: Market Overview (Donut Chart) */}
      {activeTab === "market" && (
        <div className="my-auto flex flex-col justify-between py-1">
          {/* SVG Donut / Pie Chart */}
          <div className="relative my-1 flex items-center justify-center">
            <svg viewBox="0 0 110 110" className="size-28 -rotate-90">
              {/* Background track */}
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="currentColor"
                className="text-black/5 dark:text-white/5"
                strokeWidth="16"
              />

              {/* Gainers Arc */}
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#1B867F"
                strokeWidth="16"
                strokeDasharray={`${gainerStroke} ${circumference}`}
                strokeDashoffset={gainerOffset}
                className="transition-all duration-700 ease-out"
              />

              {/* Unchanged Arc */}
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="16"
                strokeDasharray={`${unchangedStroke} ${circumference}`}
                strokeDashoffset={unchangedOffset}
                className="transition-all duration-700 ease-out"
              />

              {/* Losers Arc */}
              <circle
                cx="55"
                cy="55"
                r={radius}
                fill="none"
                stroke="#dc2626"
                strokeWidth="16"
                strokeDasharray={`${loserStroke} ${circumference}`}
                strokeDashoffset={loserOffset}
                className="transition-all duration-700 ease-out"
              />
            </svg>

            {/* Center Summary */}
            <div className="pointer-events-none absolute flex flex-col items-center justify-center font-mono">
              <span className="text-base font-extrabold text-black dark:text-white">{gainerPct.toFixed(0)}%</span>
              <span className="text-[9px] text-[#52525B] dark:text-zinc-400 uppercase">Advancing</span>
            </div>
          </div>

          {/* Legend at Bottom */}
          <div className="flex items-center justify-around border-t border-black/5 dark:border-white/5 pt-2 text-[10.5px] font-mono">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#1B867F]" />
              <span className="text-[#52525B] dark:text-zinc-300">Gainer ({gainers})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#94a3b8]" />
              <span className="text-[#52525B] dark:text-zinc-300">Unchanged ({unchanged})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#dc2626]" />
              <span className="text-[#52525B] dark:text-zinc-300">Loser ({losers})</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Sector Overview (Stacked Bars) */}
      {activeTab === "sector" && (
        <div className="my-auto flex flex-col justify-between py-1">
          {/* Top Mini Legend */}
          <div className="flex items-center justify-end gap-2.5 text-[9.5px] font-mono text-[#52525B] dark:text-zinc-400 mb-1.5">
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-[#1B867F]" /> Gainer
            </span>
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-[#94a3b8]" /> Unchanged
            </span>
            <span className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-[#dc2626]" /> Loser
            </span>
          </div>

          {/* Stacked Bars List */}
          <div className="space-y-1.5 overflow-y-auto no-scrollbar max-h-[120px] pr-1">
            {sectors.map((sector) => {
              const secTotal = sector.gainers + sector.unchanged + sector.losers
              const gPct = (sector.gainers / secTotal) * 100
              const uPct = (sector.unchanged / secTotal) * 100
              const lPct = (sector.losers / secTotal) * 100

              return (
                <div key={sector.name} className="flex items-center gap-2 text-xs">
                  <span className="w-20 shrink-0 truncate font-mono text-[10.5px] text-[#52525B] dark:text-zinc-300">
                    {sector.name}
                  </span>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#F4F5FA] dark:bg-[#000c0c] border border-black/5 dark:border-white/5">
                    <div
                      className="bg-[#1B867F] transition-all hover:brightness-110"
                      style={{ width: `${gPct}%` }}
                      title={`${sector.name} Gainers: ${sector.gainers}`}
                    />
                    <div
                      className="bg-[#94a3b8] transition-all hover:brightness-110"
                      style={{ width: `${uPct}%` }}
                      title={`${sector.name} Unchanged: ${sector.unchanged}`}
                    />
                    <div
                      className="bg-[#dc2626] transition-all hover:brightness-110"
                      style={{ width: `${lPct}%` }}
                      title={`${sector.name} Losers: ${sector.losers}`}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[10.5px] text-[#52525B] dark:text-zinc-400 border-t border-black/5 dark:border-white/5 pt-2 mt-1 font-mono">
            <span>8 Key DSE Sectors</span>
            <span className="text-[#1B867F]">75% Sectors Bullish</span>
          </div>
        </div>
      )}
    </div>
  )
}
