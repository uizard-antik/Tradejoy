"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface AdvancedMarketOverviewProps {
  gainers?: number
  unchanged?: number
  losers?: number
}

export function AdvancedMarketOverview({
  gainers = 182,
  unchanged = 70,
  losers = 145,
}: AdvancedMarketOverviewProps) {
  const total = gainers + unchanged + losers

  const gainerPct = (gainers / total) * 100
  const unchangedPct = (unchanged / total) * 100
  const loserPct = (losers / total) * 100

  const radius = 36
  const circumference = 2 * Math.PI * radius

  const gainerStroke = (gainerPct / 100) * circumference
  const unchangedStroke = (unchangedPct / 100) * circumference
  const loserStroke = (loserPct / 100) * circumference

  const gainerOffset = 0
  const unchangedOffset = -gainerStroke
  const loserOffset = -(gainerStroke + unchangedStroke)

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-4 sm:p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Market Breadth</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Total count and percentage distribution of advancing, unchanged, and declining securities
            </TooltipContent>
          </Tooltip>
        </div>

        <span className="font-mono text-xs text-[#52525B] dark:text-zinc-400">Total: {total}</span>
      </div>

      {/* Donut Chart & Side Counts */}
      <div className="my-2 flex items-center justify-around gap-4">
        {/* SVG Donut */}
        <div className="relative flex items-center justify-center shrink-0">
          <svg viewBox="0 0 100 100" className="size-24 -rotate-90">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="currentColor"
              className="text-black/5 dark:text-white/5"
              strokeWidth="14"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#1B867F"
              strokeWidth="14"
              strokeDasharray={`${gainerStroke} ${circumference}`}
              strokeDashoffset={gainerOffset}
              className="transition-all duration-700 ease-out"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="14"
              strokeDasharray={`${unchangedStroke} ${circumference}`}
              strokeDashoffset={unchangedOffset}
              className="transition-all duration-700 ease-out"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#dc2626"
              strokeWidth="14"
              strokeDasharray={`${loserStroke} ${circumference}`}
              strokeDashoffset={loserOffset}
              className="transition-all duration-700 ease-out"
            />
          </svg>

          {/* Center % */}
          <div className="pointer-events-none absolute flex flex-col items-center justify-center font-mono">
            <span className="text-sm font-extrabold text-black dark:text-white">{gainerPct.toFixed(0)}%</span>
            <span className="text-[8px] text-[#52525B] dark:text-zinc-400 uppercase">Up</span>
          </div>
        </div>

        {/* Right Metric Counter Cards */}
        <div className="flex flex-col gap-1.5 font-mono text-xs w-full max-w-[130px]">
          <div className="flex items-center justify-between rounded-lg bg-[#F4F5FA] dark:bg-[#000c0c]/80 border border-black/5 dark:border-white/5 px-2.5 py-1">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#1B867F]" />
              <span className="text-[#52525B] dark:text-zinc-300 text-[11px]">Advancing</span>
            </div>
            <span className="font-bold text-[#1B867F] dark:text-[#b7ff64]">{gainers}</span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-[#F4F5FA] dark:bg-[#000c0c]/80 border border-black/5 dark:border-white/5 px-2.5 py-1">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#94a3b8]" />
              <span className="text-[#52525B] dark:text-zinc-300 text-[11px]">Unchanged</span>
            </div>
            <span className="font-bold text-[#52525B] dark:text-zinc-300">{unchanged}</span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-[#F4F5FA] dark:bg-[#000c0c]/80 border border-black/5 dark:border-white/5 px-2.5 py-1">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-[#dc2626]" />
              <span className="text-[#52525B] dark:text-zinc-300 text-[11px]">Declining</span>
            </div>
            <span className="font-bold text-[#dc2626] dark:text-[#ff2c2c]">{losers}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA] dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2">
        <span>Advance Ratio: {(gainers / Math.max(1, losers)).toFixed(2)}x</span>
        <span className="text-[#1B867F]">Net: +{gainers - losers}</span>
      </div>
    </div>
  )
}
