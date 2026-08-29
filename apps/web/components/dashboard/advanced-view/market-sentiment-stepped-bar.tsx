"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

export function MarketSentimentSteppedBar({ score = 50 }: { score?: number }) {
  // Determine active tier (0-20 Extreme Fear, 21-40 Fear, 41-60 Neutral, 61-80 Greed, 81-100 Extreme Greed)
  const getTier = (s: number) => {
    if (s <= 20) return { label: "Extreme Fear", color: "text-[#dc2626] dark:text-[#ef4444]", idx: 0 }
    if (s <= 40) return { label: "Fear", color: "text-amber-600 dark:text-[#f97316]", idx: 1 }
    if (s <= 60) return { label: "Neutral", color: "text-zinc-600 dark:text-zinc-200", idx: 2 }
    if (s <= 80) return { label: "Greed", color: "text-[#1B867F] dark:text-[#84cc16]", idx: 3 }
    return { label: "Extreme Greed", color: "text-[#1B867F] dark:text-[#00e699]", idx: 4 }
  }

  const tier = getTier(score)

  const segments = [
    { label: "Extreme Fear", bg: "bg-[#ef4444]" },
    { label: "Fear", bg: "bg-[#f97316]" },
    { label: "Neutral", bg: "bg-[#94a3b8]" },
    { label: "Greed", bg: "bg-[#1B867F] dark:bg-[#84cc16]" },
    { label: "Extreme Greed", bg: "bg-[#0f766e] dark:bg-[#00e699]" },
  ]

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-4 sm:p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-2.5">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Fear & Greed Index</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Multi-factor sentiment index tracking market momentum, volatility, and volume skew
            </TooltipContent>
          </Tooltip>
        </div>

        <span className="font-mono text-xs text-[#52525B] dark:text-zinc-400">Score: {score}/100</span>
      </div>

      {/* Main Score & Downward Indicator Arrow */}
      <div className="my-2 flex flex-col items-center justify-center">
        <span className="font-mono text-3xl font-extrabold tracking-tight text-black dark:text-white">
          {score}
        </span>
        <span className={`font-mono text-xs font-semibold ${tier.color}`}>
          {tier.label}
        </span>

        {/* Downward Pointer Triangle */}
        <div className="my-1 flex items-center justify-center text-black dark:text-white">
          <svg viewBox="0 0 16 10" className="h-2.5 w-4 fill-current">
            <polygon points="8,10 0,0 16,0" />
          </svg>
        </div>

        {/* 5-Stepped Segmented Color Bar */}
        <div className="grid grid-cols-5 gap-1.5 w-full mt-1">
          {segments.map((seg, idx) => {
            const isActive = tier.idx === idx
            return (
              <div
                key={seg.label}
                className={`flex h-6 flex-col items-center justify-center rounded-md px-1 transition-all ${
                  seg.bg
                } ${
                  isActive
                    ? "ring-2 ring-black dark:ring-white shadow-md scale-[1.03] z-10"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                <span className="text-[8px] font-mono font-bold leading-none text-white dark:text-black truncate max-w-full">
                  {seg.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA] dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2">
        <span>0 = Extreme Fear</span>
        <span>100 = Extreme Greed</span>
      </div>
    </div>
  )
}
