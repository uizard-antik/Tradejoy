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

export function SectorOverviewBars({ sectors = DEFAULT_SECTORS }: { sectors?: SectorData[] }) {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1818]/90 p-5 shadow-xl backdrop-blur-xl">
      {/* Header with Legend */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-white">Sector Overview</h3>
          <Tooltip>
            <TooltipTrigger className="text-zinc-500 hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Market breadth and adv/dec distribution broken down by key DSE sectors
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2.5 text-[10px] font-mono text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#00e699]" /> Gainer
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#94a3b8]" /> Unchanged
          </span>
          <span className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#ff4d4d]" /> Loser
          </span>
        </div>
      </div>

      {/* Stacked Bars List */}
      <div className="my-2 space-y-2 overflow-y-auto no-scrollbar max-h-[140px] pr-1">
        {sectors.map((sector) => {
          const total = sector.gainers + sector.unchanged + sector.losers
          const gPct = (sector.gainers / total) * 100
          const uPct = (sector.unchanged / total) * 100
          const lPct = (sector.losers / total) * 100

          return (
            <div key={sector.name} className="flex items-center gap-2 text-xs">
              <span className="w-24 shrink-0 truncate font-mono text-[11px] text-zinc-300">
                {sector.name}
              </span>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#000c0c] border border-white/5">
                <div
                  className="bg-[#00e699] transition-all hover:brightness-110"
                  style={{ width: `${gPct}%` }}
                  title={`${sector.name} Gainers: ${sector.gainers}`}
                />
                <div
                  className="bg-[#94a3b8] transition-all hover:brightness-110"
                  style={{ width: `${uPct}%` }}
                  title={`${sector.name} Unchanged: ${sector.unchanged}`}
                />
                <div
                  className="bg-[#ff4d4d] transition-all hover:brightness-110"
                  style={{ width: `${lPct}%` }}
                  title={`${sector.name} Losers: ${sector.losers}`}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[11px] text-zinc-400 border-t border-white/5 pt-2">
        <span>8 Key DSE Sectors</span>
        <span className="font-mono text-[#00e699]">75% Sectors Bullish</span>
      </div>
    </div>
  )
}
