"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface SectorCompareItem {
  sector: string
  advancing: number
  declining: number
}

const SECTOR_COMPARISONS: SectorCompareItem[] = [
  { sector: "Pharma", advancing: 18, declining: 6 },
  { sector: "Bank", advancing: 24, declining: 4 },
  { sector: "Engineering", advancing: 22, declining: 8 },
  { sector: "Fuel & Power", advancing: 15, declining: 3 },
  { sector: "Textile", advancing: 28, declining: 16 },
  { sector: "Food & Allied", advancing: 12, declining: 5 },
  { sector: "IT Sector", advancing: 9, declining: 1 },
  { sector: "Cement", advancing: 7, declining: 2 },
  { sector: "Fin. Inst.", advancing: 14, declining: 3 },
  { sector: "Telecomm", advancing: 3, declining: 1 },
]

export function SectorAdvDecComparison() {
  const maxVal = Math.max(...SECTOR_COMPARISONS.map((s) => Math.max(s.advancing, s.declining)))

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header with Legend */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Sector Advance/Decline</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Comparative dual breakdown of advancing vs declining securities per industry
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-mono text-[#52525B] dark:text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#1B867F] dark:bg-[#00e699]" /> Advancing
          </span>
          <span className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-[#dc2626] dark:bg-[#0ea5e9]" /> Declining
          </span>
        </div>
      </div>

      {/* Dual Bar Comparison Rows */}
      <div className="mt-3 space-y-2.5 overflow-y-auto no-scrollbar max-h-[260px] pr-1">
        {SECTOR_COMPARISONS.map((item) => {
          const advWidth = (item.advancing / maxVal) * 100
          const decWidth = (item.declining / maxVal) * 100

          return (
            <div key={item.sector} className="flex flex-col gap-1 font-mono text-xs">
              <div className="flex items-center justify-between text-[11px] text-black dark:text-zinc-300">
                <span className="font-semibold">{item.sector}</span>
                <span className="text-[10px] text-[#A1A1AA] dark:text-zinc-500">
                  {item.advancing} Adv / {item.declining} Dec
                </span>
              </div>

              {/* Dual Bar Track */}
              <div className="flex flex-col gap-0.5">
                {/* Advancing Bar */}
                <div className="h-1.5 w-full rounded-full bg-[#F4F5FA] dark:bg-[#000c0c] overflow-hidden border border-black/5 dark:border-white/5">
                  <div
                    className="h-full rounded-full bg-[#1B867F] dark:bg-[#00e699] transition-all"
                    style={{ width: `${advWidth}%` }}
                  />
                </div>
                {/* Declining Bar */}
                <div className="h-1.5 w-full rounded-full bg-[#F4F5FA] dark:bg-[#000c0c] overflow-hidden border border-black/5 dark:border-white/5">
                  <div
                    className="h-full rounded-full bg-[#dc2626] dark:bg-[#0ea5e9] transition-all"
                    style={{ width: `${decWidth}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
