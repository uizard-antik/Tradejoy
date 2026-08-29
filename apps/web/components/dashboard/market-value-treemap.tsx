"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon, FullScreenIcon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface TreemapStock {
  ticker: string
  name: string
  change: number
  weight: number // Relative flex weight
}

interface TreemapSector {
  name: string
  weight: number
  stocks: TreemapStock[]
}

const SECTORS_DATA: TreemapSector[] = [
  {
    name: "Banking",
    weight: 3.5,
    stocks: [
      { ticker: "CITYBANK", name: "City Bank", change: 2.51, weight: 1.8 },
      { ticker: "DHAKABANK", name: "Dhaka Bank", change: 1.65, weight: 1.4 },
      { ticker: "BRACBANK", name: "BRAC Bank", change: 2.1, weight: 1.6 },
      { ticker: "ABBANK", name: "AB Bank", change: 1.05, weight: 0.8 },
      { ticker: "EBL", name: "Eastern Bank", change: -0.75, weight: 0.9 },
      { ticker: "PUBALIBANK", name: "Pubali Bank", change: -1.2, weight: 0.7 },
      { ticker: "MTB", name: "Mutual Trust", change: 1.75, weight: 0.6 },
      { ticker: "PRIMEBANK", name: "Prime Bank", change: 0.0, weight: 0.6 },
      { ticker: "ISLAMIBANK", name: "Islami Bank", change: 2.88, weight: 1.2 },
    ],
  },
  {
    name: "Pharmaceuticals",
    weight: 3.0,
    stocks: [
      { ticker: "SQURPHARMA", name: "Square Pharma", change: 0.94, weight: 2.5 },
      { ticker: "RENATA", name: "Renata PLC", change: -0.88, weight: 1.6 },
      { ticker: "BXPHARMA", name: "Beximco Pharma", change: 1.15, weight: 1.3 },
      { ticker: "BEACONPHAR", name: "Beacon Pharma", change: 3.2, weight: 1.0 },
      { ticker: "ORIONPHARM", name: "Orion Pharma", change: -1.73, weight: 0.9 },
      { ticker: "IBNSINA", name: "Ibn Sina", change: 0.45, weight: 0.6 },
    ],
  },
  {
    name: "Fuel & Power",
    weight: 2.2,
    stocks: [
      { ticker: "UPGDCL", name: "United Power", change: 2.4, weight: 1.4 },
      { ticker: "SUMITPOWER", name: "Summit Power", change: -2.1, weight: 1.1 },
      { ticker: "TITASGAS", name: "Titas Gas", change: -0.9, weight: 0.8 },
      { ticker: "MPETROLEUM", name: "Meghna Pet", change: 1.8, weight: 0.7 },
      { ticker: "POWERGRID", name: "Power Grid", change: 0.0, weight: 0.6 },
    ],
  },
  {
    name: "Telecommunication & IT",
    weight: 2.4,
    stocks: [
      { ticker: "GP", name: "Grameenphone", change: 1.56, weight: 2.8 },
      { ticker: "BSCCO", name: "Submarine Cable", change: 3.8, weight: 0.9 },
      { ticker: "GENEXIL", name: "Genex Infosys", change: -1.4, weight: 0.7 },
      { ticker: "AAMRATECH", name: "aamra tech", change: 0.6, weight: 0.5 },
    ],
  },
  {
    name: "Engineering & Cement",
    weight: 2.0,
    stocks: [
      { ticker: "LHBL", name: "LafargeHolcim", change: 2.48, weight: 1.8 },
      { ticker: "BSRMSTEEL", name: "BSRM Steels", change: -1.8, weight: 1.1 },
      { ticker: "HEIDELBCEM", name: "Heidelberg", change: 0.9, weight: 0.7 },
      { ticker: "OLYMPIC", name: "Olympic Ind.", change: -0.4, weight: 0.8 },
    ],
  },
]

export function MarketValueTreemap({ onSelectStock }: { onSelectStock?: (ticker: string) => void }) {
  const [selectedSector, setSelectedSector] = React.useState<string | null>(null)
  const [isFullscreen, setIsFullscreen] = React.useState(false)

  const getStockColor = (change: number) => {
    if (change >= 3) return "bg-[#00e699] text-black font-extrabold shadow-sm"
    if (change >= 1.5) return "bg-[#22c55e] text-black font-bold"
    if (change > 0) return "bg-[#15803d] text-white font-semibold"
    if (change === 0) return "bg-[#334155] text-zinc-300"
    if (change > -1.5) return "bg-[#991b1b] text-white font-semibold"
    if (change > -3) return "bg-[#dc2626] text-white font-bold"
    return "bg-[#ef4444] text-white font-extrabold"
  }

  const displayedSectors = selectedSector
    ? SECTORS_DATA.filter((s) => s.name === selectedSector)
    : SECTORS_DATA

  return (
    <div
      className={`flex w-full flex-col rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl transition-all ${
        isFullscreen ? "fixed inset-4 z-50 overflow-auto bg-[var(--canvas-void)]" : ""
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-black dark:text-white">Value Map</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Interactive market capitalization & turnover treemap showing live relative equity changes
            </TooltipContent>
          </Tooltip>

          {selectedSector && (
            <button
              type="button"
              onClick={() => setSelectedSector(null)}
              className="rounded-full bg-black/5 dark:bg-white/10 px-2.5 py-0.5 font-mono text-xs text-[#1B867F] dark:text-[#b7ff64] hover:bg-black/10 dark:hover:bg-white/20 transition-all cursor-pointer"
            >
              Reset Zoom ({selectedSector})
            </button>
          )}
        </div>

        {/* Indicators Color Scale Legend */}
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-[#52525B] dark:text-zinc-400 mr-1">Indicators:</span>
          <div className="flex items-center gap-1">
            <span className="rounded bg-[#ef4444] px-1.5 py-0.5 text-[10px] font-bold text-white">-5</span>
            <span className="rounded bg-[#dc2626] px-1.5 py-0.5 text-[10px] font-bold text-white">-3</span>
            <span className="rounded bg-[#991b1b] px-1.5 py-0.5 text-[10px] font-bold text-white">-1</span>
            <span className="rounded bg-[#71717a] px-1.5 py-0.5 text-[10px] font-bold text-white">0</span>
            <span className="rounded bg-[#15803d] px-1.5 py-0.5 text-[10px] font-bold text-white">+1</span>
            <span className="rounded bg-[#16a34a] px-1.5 py-0.5 text-[10px] font-bold text-white">+3</span>
            <span className="rounded bg-[#1B867F] dark:bg-[#00e699] px-1.5 py-0.5 text-[10px] font-bold text-white dark:text-black">+5</span>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="ml-2 rounded-lg p-1 text-[#52525B] dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-black dark:hover:text-white transition-all cursor-pointer"
            title="Toggle Fullscreen"
          >
            <HugeiconsIcon icon={FullScreenIcon} className="size-4" />
          </button>
        </div>
      </div>

      {/* Treemap Grid Canvas */}
      <div className="mt-4 flex min-h-[340px] w-full flex-wrap gap-2 rounded-xl border border-black/5 dark:border-white/5 bg-[#F4F5FA] dark:bg-[#000c0c]/80 p-2">
        {displayedSectors.map((sector) => (
          <div
            key={sector.name}
            style={{ flex: sector.weight }}
            className="flex min-w-[200px] flex-col rounded-lg border border-black/5 dark:border-white/10 bg-white dark:bg-[#000c0c] p-2 shadow-inner"
          >
            {/* Sector Header */}
            <div
              onClick={() => setSelectedSector(selectedSector ? null : sector.name)}
              className="flex cursor-pointer items-center justify-between border-b border-black/5 dark:border-white/10 pb-1 mb-1.5 text-[11px] font-bold text-black dark:text-zinc-300 hover:text-[#1B867F] dark:hover:text-[#b7ff64] transition-colors"
            >
              <span>{sector.name}</span>
              <span className="font-mono text-[9px] text-[#A1A1AA] dark:text-zinc-500">
                {sector.stocks.length} equities
              </span>
            </div>

            {/* Nested Equity Tiles */}
            <div className="flex flex-1 flex-wrap gap-1.5">
              {sector.stocks.map((stock) => {
                const colorClass = getStockColor(stock.change)
                return (
                  <button
                    key={stock.ticker}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectStock?.(stock.ticker)
                    }}
                    style={{ flex: stock.weight }}
                    className={`group relative flex min-h-[50px] min-w-[65px] flex-col items-center justify-center rounded-md p-1 transition-all duration-150 hover:scale-[1.03] hover:z-10 cursor-pointer ${colorClass}`}
                    title={`${stock.name} (${stock.ticker}): ${stock.change > 0 ? "+" : ""}${stock.change}%`}
                  >
                    <span className="font-mono text-[11px] leading-tight block truncate max-w-full">
                      {stock.ticker}
                    </span>
                    <span className="font-mono text-[10px] block opacity-95">
                      {stock.change > 0 ? "+" : ""}
                      {stock.change.toFixed(2)}%
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Info Note */}
      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#E0ECEB]/40 dark:bg-white/[0.03] px-3 py-2 text-[11px] text-[#52525B] dark:text-zinc-400">
        <HugeiconsIcon icon={InformationCircleIcon} className="size-4 shrink-0 text-[#1B867F] dark:text-[#b7ff64]" />
        <span>
          Left mouse click (or Tap) to zoom into a sector and click header to zoom out. Hover over an equity tile to inspect performance indicators.
        </span>
      </div>
    </div>
  )
}
