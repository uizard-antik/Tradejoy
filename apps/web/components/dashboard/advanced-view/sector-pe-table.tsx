"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface SectorPEItem {
  sector: string
  currentPE: number
  highPE: number
  lowPE: number
}

const SECTOR_PE_DATA: SectorPEItem[] = [
  { sector: "Bank", currentPE: 7.8, highPE: 11.2, lowPE: 6.4 },
  { sector: "Pharma", currentPE: 16.4, highPE: 22.8, lowPE: 14.2 },
  { sector: "Engineering", currentPE: 14.2, highPE: 19.5, lowPE: 11.8 },
  { sector: "Fuel & Power", currentPE: 11.6, highPE: 15.4, lowPE: 9.8 },
  { sector: "Food & Allied", currentPE: 21.8, highPE: 28.5, lowPE: 18.2 },
  { sector: "Textile", currentPE: 18.5, highPE: 24.2, lowPE: 15.1 },
  { sector: "Cement", currentPE: 19.2, highPE: 26.0, lowPE: 16.4 },
  { sector: "IT Sector", currentPE: 24.6, highPE: 34.0, lowPE: 19.8 },
]

export function SectorPETable() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Sector PE Ratio</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Weighted Price-to-Earnings ratios per industry with 52w historical valuation bounds
            </TooltipContent>
          </Tooltip>
        </div>

        <span className="font-mono text-xs text-[#52525B] dark:text-zinc-400">8 Sectors</span>
      </div>

      {/* Table */}
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-black/5 dark:border-white/5 text-[#52525B] dark:text-zinc-500 font-sans text-[10.5px]">
              <th className="py-2 pl-2">Sector</th>
              <th className="py-2 text-right">Sector PE</th>
              <th className="py-2 text-right">Apex</th>
              <th className="py-2 text-right pr-2">Low</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {SECTOR_PE_DATA.map((item) => (
              <tr key={item.sector} className="transition-colors hover:bg-black/5 dark:hover:bg-white/5">
                <td className="py-2 pl-2 font-bold text-black dark:text-white">{item.sector}</td>
                <td className="py-2 text-right font-bold text-[#1B867F] dark:text-[#b7ff64]">
                  {item.currentPE.toFixed(1)}x
                </td>
                <td className="py-2 text-right text-[#52525B] dark:text-zinc-400">{item.highPE.toFixed(1)}x</td>
                <td className="py-2 text-right pr-2 text-[#52525B] dark:text-zinc-400">{item.lowPE.toFixed(1)}x</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
