"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon, Time02Icon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

type IndexKey = "DSEX" | "DS30" | "DSES"

interface IndexData {
  name: string
  fullName: string
  value: number
  change: number
  percentChange: number
  time: string
  totalValueCr: string
  totalTraded: string
  totalVolume: string
  dayOpen: string
  dayHigh: string
  dayLow: string
  path: string
}

const INDICES: Record<IndexKey, IndexData> = {
  DSEX: {
    name: "DSEX",
    fullName: "DSE Broad Index",
    value: 6412.21,
    change: 42.35,
    percentChange: 0.79,
    time: "Mar 30, 2026 • 2:30 PM",
    totalValueCr: "146.70",
    totalTraded: "46,510",
    totalVolume: "84,140,643",
    dayOpen: "6,381.62",
    dayHigh: "6,448.12",
    dayLow: "6,370.89",
    path: "M0,130 Q50,110 100,120 T200,60 T300,100 T400,70 T500,85 T600,110 T700,80 T800,120",
  },
  DS30: {
    name: "DS30",
    fullName: "DSE 30 Blue-Chip Index",
    value: 2282.45,
    change: 18.8,
    percentChange: 0.83,
    time: "Mar 30, 2026 • 2:30 PM",
    totalValueCr: "98.40",
    totalTraded: "28,120",
    totalVolume: "42,890,110",
    dayOpen: "2,268.20",
    dayHigh: "2,291.00",
    dayLow: "2,265.50",
    path: "M0,120 Q60,95 120,105 T240,55 T360,90 T480,65 T600,80 T720,70 T800,95",
  },
  DSES: {
    name: "DSES",
    fullName: "DSE Shariah Index",
    value: 1380.4,
    change: -2.1,
    percentChange: -0.15,
    time: "Mar 30, 2026 • 2:30 PM",
    totalValueCr: "52.30",
    totalTraded: "16,240",
    totalVolume: "24,650,200",
    dayOpen: "1,383.50",
    dayHigh: "1,386.10",
    dayLow: "1,378.90",
    path: "M0,60 Q60,75 120,70 T240,110 T360,85 T480,115 T600,100 T720,110 T800,95",
  },
}

export function AdvancedIndexTrendCard() {
  const [selectedIndex, setSelectedIndex] = React.useState<IndexKey>("DSEX")
  const data = INDICES[selectedIndex]
  const isPos = data.change >= 0

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header with Title and Index Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-black dark:text-white">Index Value</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Real-time intraday price movement and volume turnover for major DSE benchmark indices
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Index Selector Tabs */}
        <div className="flex items-center gap-6">
          {(["DSEX", "DS30", "DSES"] as IndexKey[]).map((tab) => {
            const isActive = selectedIndex === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedIndex(tab)}
                className={`relative pb-1 font-mono text-sm font-bold transition-all ${
                  isActive
                    ? "text-[#1B867F] dark:text-[#b7ff64]"
                    : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
                }`}
              >
                {tab}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Index Price & Timestamp */}
      <div className="mt-3 flex flex-wrap items-baseline gap-3">
        <span className="font-mono text-3xl font-extrabold tracking-tight text-black dark:text-white">
          {data.value.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
            isPos
              ? "bg-[#1B867F]/10 dark:bg-[#b7ff64]/10 text-[#1B867F] dark:text-[#b7ff64] border border-[#1B867F]/30 dark:border-[#b7ff64]/30"
              : "bg-[#dc2626]/10 dark:bg-[#ff2c2c]/10 text-[#dc2626] dark:text-[#ff2c2c] border border-[#dc2626]/30 dark:border-[#ff2c2c]/30"
          }`}
        >
          {isPos ? "+" : ""}
          {data.change.toFixed(2)} ({isPos ? "+" : ""}
          {data.percentChange.toFixed(2)}%)
        </span>

        <div className="flex items-center gap-1.5 text-xs text-[#52525B] dark:text-zinc-400 font-mono">
          <HugeiconsIcon icon={Time02Icon} className="size-3.5 text-[#A1A1AA] dark:text-zinc-500" />
          <span>{data.time}</span>
        </div>
      </div>

      {/* Chart Canvas with Integrated Right-Side Metrics Column */}
      <div className="mt-3 grid grid-cols-1 gap-3.5 md:grid-cols-12 flex-1">
        {/* Left 9-Cols: Area Trend Wave */}
        <div className="relative md:col-span-9 flex flex-col justify-between rounded-xl border border-black/5 dark:border-white/5 bg-[#F4F5FA] dark:bg-[#000c0c]/80 p-3.5 min-h-[220px]">
          <div className="relative flex-1 min-h-[160px] w-full overflow-hidden">
            <svg className="h-full w-full" viewBox="0 0 800 160" preserveAspectRatio="none">
              <defs>
                <linearGradient id={`advIndexGrad-${selectedIndex}`} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isPos ? "#1B867F" : "#dc2626"}
                    stopOpacity="0.35"
                  />
                  <stop
                    offset="100%"
                    stopColor={isPos ? "#1B867F" : "#dc2626"}
                    stopOpacity="0.0"
                  />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1="30" x2="800" y2="30" stroke="currentColor" className="text-black/5 dark:text-white/5" strokeDasharray="3" />
              <line x1="0" y1="70" x2="800" y2="70" stroke="currentColor" className="text-black/5 dark:text-white/5" strokeDasharray="3" />
              <line x1="0" y1="110" x2="800" y2="110" stroke="currentColor" className="text-black/5 dark:text-white/5" strokeDasharray="3" />

              {/* Area */}
              <path
                d={`${data.path} L800,160 L0,160 Z`}
                fill={`url(#advIndexGrad-${selectedIndex})`}
              />

              {/* Line */}
              <path
                d={data.path}
                fill="none"
                stroke={isPos ? "#1B867F" : "#dc2626"}
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2">
            <span>10:00</span>
            <span>10:45</span>
            <span>11:30</span>
            <span>12:15</span>
            <span>13:00</span>
            <span>13:45</span>
            <span>14:30 (Close)</span>
          </div>
        </div>

        {/* Right 3-Cols: Vertical Metrics Column */}
        <div className="md:col-span-3 flex flex-col justify-between gap-1.5 rounded-xl border border-black/5 dark:border-white/5 bg-[#F4F5FA] dark:bg-[#000c0c]/80 p-3 font-mono text-xs">
          {/* Total Value */}
          <div className="border-b border-black/5 dark:border-white/5 pb-1.5">
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Total Value (Cr)
            </span>
            <span className="text-sm font-bold text-[#1B867F] dark:text-[#b7ff64] block">
              ৳ {data.totalValueCr}
            </span>
          </div>

          {/* Total Traded */}
          <div className="border-b border-black/5 dark:border-white/5 pb-1.5">
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Total Traded
            </span>
            <span className="text-xs font-bold text-black dark:text-white block">
              {data.totalTraded}
            </span>
          </div>

          {/* Total Volume */}
          <div className="border-b border-black/5 dark:border-white/5 pb-1.5">
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Total Volume
            </span>
            <span className="text-xs font-bold text-black dark:text-white block">
              {data.totalVolume}
            </span>
          </div>

          {/* Day Open */}
          <div className="border-b border-black/5 dark:border-white/5 pb-1.5">
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Day Open
            </span>
            <span className="text-xs font-bold text-[#52525B] dark:text-zinc-300 block">
              {data.dayOpen}
            </span>
          </div>

          {/* Day High */}
          <div className="border-b border-black/5 dark:border-white/5 pb-1.5">
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Day High
            </span>
            <span className="text-xs font-bold text-[#1B867F] dark:text-[#b7ff64] block">
              {data.dayHigh}
            </span>
          </div>

          {/* Day Low */}
          <div>
            <span className="text-[10px] text-[#52525B] dark:text-zinc-500 uppercase tracking-wider block">
              Day Low
            </span>
            <span className="text-xs font-bold text-[#dc2626] dark:text-[#ff2c2c] block">
              {data.dayLow}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
