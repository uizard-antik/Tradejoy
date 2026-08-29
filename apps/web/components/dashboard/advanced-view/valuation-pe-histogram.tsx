"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface PEBand {
  label: string
  count: number
  percent: number
}

const PE_BANDS: PEBand[] = [
  { label: "<15 PE", count: 86, percent: 38 },
  { label: "15-25 PE", count: 124, percent: 55 },
  { label: ">25 PE", count: 168, percent: 74 },
]

export function ValuationPEHistogram() {
  const maxCount = Math.max(...PE_BANDS.map((b) => b.count))

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">PE Distribution</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Distribution of companies across Price-to-Earnings valuation tiers
            </TooltipContent>
          </Tooltip>
        </div>

        <span className="font-mono text-xs text-[#52525B] dark:text-zinc-400">Total: 378 Cos</span>
      </div>

      {/* Vertical Histogram Bars */}
      <div className="my-3 flex items-end justify-around gap-6 h-44 px-4">
        {PE_BANDS.map((band) => {
          const heightPercent = (band.count / maxCount) * 100

          return (
            <div key={band.label} className="flex flex-col items-center gap-2 h-full justify-end flex-1">
              <span className="font-mono text-xs font-bold text-black dark:text-white">
                {band.count}
              </span>

              {/* Bar */}
              <div className="relative w-full max-w-[56px] rounded-t-lg bg-[#F4F5FA] dark:bg-[#000c0c] h-32 flex items-end overflow-hidden border border-black/5 dark:border-white/5">
                <div
                  className="w-full rounded-t-lg bg-[#1B867F] dark:bg-[#b7ff64] transition-all duration-700 hover:brightness-110"
                  style={{ height: `${heightPercent}%` }}
                />
              </div>

              {/* Label */}
              <span className="font-mono text-[11px] font-semibold text-[#52525B] dark:text-zinc-300">
                {band.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10.5px] font-mono text-[#A1A1AA] dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2">
        <span>Market Avg PE: 14.8x</span>
        <span className="text-[#1B867F] dark:text-[#b7ff64]">Fair Valuation</span>
      </div>
    </div>
  )
}
