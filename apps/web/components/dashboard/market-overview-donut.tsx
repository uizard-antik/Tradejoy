"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface MarketOverviewDonutProps {
  gainers?: number
  unchanged?: number
  losers?: number
}

export function MarketOverviewDonut({
  gainers = 214,
  unchanged = 68,
  losers = 102,
}: MarketOverviewDonutProps) {
  const total = gainers + unchanged + losers

  const gainerPct = (gainers / total) * 100
  const unchangedPct = (unchanged / total) * 100
  const loserPct = (losers / total) * 100

  // SVG Donut calculations (Circumference of r=40 is 2 * PI * 40 = ~251.32)
  const radius = 40
  const circumference = 2 * Math.PI * radius

  const gainerStroke = (gainerPct / 100) * circumference
  const unchangedStroke = (unchangedPct / 100) * circumference
  const loserStroke = (loserPct / 100) * circumference

  const gainerOffset = 0
  const unchangedOffset = -gainerStroke
  const loserOffset = -(gainerStroke + unchangedStroke)

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0d1818]/90 p-5 shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-white">Market Overview</h3>
          <Tooltip>
            <TooltipTrigger className="text-zinc-500 hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Breakdown of advancing, unchanged, and declining securities across DSE
            </TooltipContent>
          </Tooltip>
        </div>
        <span className="font-mono text-xs text-zinc-400">Total: {total}</span>
      </div>

      {/* SVG Donut / Pie Chart */}
      <div className="relative my-2 flex items-center justify-center">
        <svg viewBox="0 0 110 110" className="size-32 -rotate-90">
          {/* Background circle */}
          <circle
            cx="55"
            cy="55"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="18"
          />

          {/* Gainers Arc */}
          <circle
            cx="55"
            cy="55"
            r={radius}
            fill="none"
            stroke="#00e699"
            strokeWidth="18"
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
            strokeWidth="18"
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
            stroke="#ff4d4d"
            strokeWidth="18"
            strokeDasharray={`${loserStroke} ${circumference}`}
            strokeDashoffset={loserOffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center Summary */}
        <div className="pointer-events-none absolute flex flex-col items-center justify-center font-mono">
          <span className="text-lg font-bold text-white">{gainerPct.toFixed(0)}%</span>
          <span className="text-[10px] text-zinc-400 uppercase">Advancing</span>
        </div>
      </div>

      {/* Legend at Bottom */}
      <div className="flex items-center justify-around border-t border-white/5 pt-2 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#00e699]" />
          <span className="text-zinc-300">Gainer ({gainers})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#94a3b8]" />
          <span className="text-zinc-300">Unchanged ({unchanged})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#ff4d4d]" />
          <span className="text-zinc-300">Loser ({losers})</span>
        </div>
      </div>
    </div>
  )
}
