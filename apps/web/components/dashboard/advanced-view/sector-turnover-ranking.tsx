"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

type RankingTab = "value" | "trade" | "percent"

interface SectorRank {
  name: string
  valueCr: number
  trades: string
  percent: number
}

const SECTOR_RANKS: SectorRank[] = [
  { name: "Pharma", valueCr: 98.4, trades: "14,200", percent: 22.4 },
  { name: "Bank", valueCr: 84.6, trades: "12,850", percent: 19.3 },
  { name: "Engineering", valueCr: 62.1, trades: "9,640", percent: 14.1 },
  { name: "Fuel & Power", valueCr: 48.9, trades: "7,820", percent: 11.2 },
  { name: "Textile", valueCr: 38.5, trades: "6,910", percent: 8.8 },
  { name: "Food & Allied", valueCr: 31.2, trades: "5,420", percent: 7.1 },
  { name: "IT Sector", valueCr: 26.8, trades: "4,890", percent: 6.1 },
  { name: "Cement", valueCr: 21.4, trades: "3,750", percent: 4.9 },
  { name: "Fin. Inst.", valueCr: 16.5, trades: "2,840", percent: 3.8 },
  { name: "Telecomm", valueCr: 10.2, trades: "1,980", percent: 2.3 },
]

export function SectorTurnoverRanking() {
  const [tab, setTab] = React.useState<RankingTab>("value")

  const maxValue = Math.max(...SECTOR_RANKS.map((s) => s.valueCr))

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Sector Distribution</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Ranked sector breakdown by total traded turnover value, trades, and market share
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-3 text-[11px] font-mono">
          {(
            [
              { key: "value", label: "Total Value" },
              { key: "trade", label: "Total Trade" },
              { key: "percent", label: "Percent" },
            ] as const
          ).map((t) => {
            const isActive = tab === t.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`relative pb-1 font-bold transition-all ${
                  isActive
                    ? "text-[#1B867F] dark:text-[#b7ff64]"
                    : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
                }`}
              >
                {t.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Ranked Horizontal Bars */}
      <div className="mt-3 space-y-2 overflow-y-auto no-scrollbar max-h-[260px] pr-1">
        {SECTOR_RANKS.map((sector, i) => {
          const barWidth = (sector.valueCr / maxValue) * 100

          return (
            <div key={sector.name} className="flex items-center gap-3 text-xs font-mono">
              <span className="w-24 shrink-0 truncate text-[#52525B] dark:text-zinc-300 text-[11px]">
                {sector.name}
              </span>

              {/* Bar */}
              <div className="relative flex-1 h-3.5 rounded-r-md bg-[#F4F5FA] dark:bg-[#000c0c] overflow-hidden border border-black/5 dark:border-white/5">
                <div
                  className="h-full rounded-r-md bg-[#1B867F] dark:bg-[#b7ff64] transition-all duration-500 hover:brightness-110"
                  style={{ width: `${barWidth}%` }}
                />
              </div>

              {/* Value */}
              <span className="w-16 text-right font-bold text-black dark:text-white text-[11px]">
                {tab === "value"
                  ? `৳${sector.valueCr} Cr`
                  : tab === "trade"
                  ? sector.trades
                  : `${sector.percent}%`}
              </span>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] font-mono text-[#A1A1AA] dark:text-zinc-500 border-t border-black/5 dark:border-white/5 pt-2 mt-2">
        <span>Top 10 Sectors</span>
        <span className="text-[#1B867F] dark:text-[#b7ff64]">Pharma & Bank lead at 41.7%</span>
      </div>
    </div>
  )
}
