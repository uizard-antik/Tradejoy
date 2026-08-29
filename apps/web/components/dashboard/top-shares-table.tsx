"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

type TopCategory = "trade" | "value" | "volume"

interface ShareItem {
  code: string
  company: string
  ltp: number
  change: number
  percentChange: number
  range52wLow: number
  range52wHigh: number
  tradeCount: string
  valueCr: string
  volume: string
}

const SHARES_DATA: Record<TopCategory, ShareItem[]> = {
  trade: [
    { code: "SQURPHARMA", company: "Square Pharmaceuticals", ltp: 226.5, change: 2.1, percentChange: 0.94, range52wLow: 208.0, range52wHigh: 235.5, tradeCount: "5,420", valueCr: "42.8", volume: "1.89M" },
    { code: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, range52wLow: 42.5, range52wHigh: 72.0, tradeCount: "4,890", valueCr: "38.2", volume: "5.60M" },
    { code: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, range52wLow: 21.0, range52wHigh: 31.4, tradeCount: "4,110", valueCr: "29.4", volume: "10.28M" },
    { code: "GP", company: "Grameenphone Ltd.", ltp: 312.4, change: 4.8, percentChange: 1.56, range52wLow: 240.0, range52wHigh: 335.0, tradeCount: "3,870", valueCr: "35.6", volume: "1.14M" },
    { code: "BATBC", company: "British American Tobacco", ltp: 388.9, change: -3.5, percentChange: -0.89, range52wLow: 350.0, range52wHigh: 450.0, tradeCount: "3,650", valueCr: "24.9", volume: "640K" },
    { code: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, range52wLow: 58.0, range52wHigh: 79.5, tradeCount: "3,420", valueCr: "26.1", volume: "3.51M" },
    { code: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, range52wLow: 640.0, range52wHigh: 850.0, tradeCount: "3,110", valueCr: "21.5", volume: "310K" },
    { code: "BEXIMCO", company: "Beximco Limited", ltp: 115.6, change: 0.0, percentChange: 0.0, range52wLow: 115.6, range52wHigh: 120.0, tradeCount: "2,890", valueCr: "18.3", volume: "1.58M" },
    { code: "ISLAMIBANK", company: "Islami Bank BD", ltp: 42.8, change: 1.2, percentChange: 2.88, range52wLow: 32.0, range52wHigh: 46.5, tradeCount: "2,650", valueCr: "19.8", volume: "4.62M" },
    { code: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, range52wLow: 54.0, range52wHigh: 84.0, tradeCount: "2,410", valueCr: "15.0", volume: "2.40M" },
  ],
  value: [
    { code: "SQURPHARMA", company: "Square Pharmaceuticals", ltp: 226.5, change: 2.1, percentChange: 0.94, range52wLow: 208.0, range52wHigh: 235.5, tradeCount: "5,420", valueCr: "42.8", volume: "1.89M" },
    { code: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, range52wLow: 42.5, range52wHigh: 72.0, tradeCount: "4,890", valueCr: "38.2", volume: "5.60M" },
    { code: "GP", company: "Grameenphone Ltd.", ltp: 312.4, change: 4.8, percentChange: 1.56, range52wLow: 240.0, range52wHigh: 335.0, tradeCount: "3,870", valueCr: "35.6", volume: "1.14M" },
    { code: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, range52wLow: 21.0, range52wHigh: 31.4, tradeCount: "4,110", valueCr: "29.4", volume: "10.28M" },
    { code: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, range52wLow: 58.0, range52wHigh: 79.5, tradeCount: "3,420", valueCr: "26.1", volume: "3.51M" },
    { code: "BATBC", company: "British American Tobacco", ltp: 388.9, change: -3.5, percentChange: -0.89, range52wLow: 350.0, range52wHigh: 450.0, tradeCount: "3,650", valueCr: "24.9", volume: "640K" },
    { code: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, range52wLow: 640.0, range52wHigh: 850.0, tradeCount: "3,110", valueCr: "21.5", volume: "310K" },
    { code: "ISLAMIBANK", company: "Islami Bank BD", ltp: 42.8, change: 1.2, percentChange: 2.88, range52wLow: 32.0, range52wHigh: 46.5, tradeCount: "2,650", valueCr: "19.8", volume: "4.62M" },
    { code: "BEXIMCO", company: "Beximco Limited", ltp: 115.6, change: 0.0, percentChange: 0.0, range52wLow: 115.6, range52wHigh: 120.0, tradeCount: "2,890", valueCr: "18.3", volume: "1.58M" },
    { code: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, range52wLow: 54.0, range52wHigh: 84.0, tradeCount: "2,410", valueCr: "15.0", volume: "2.40M" },
  ],
  volume: [
    { code: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, range52wLow: 21.0, range52wHigh: 31.4, tradeCount: "4,110", valueCr: "29.4", volume: "10.28M" },
    { code: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, range52wLow: 42.5, range52wHigh: 72.0, tradeCount: "4,890", valueCr: "38.2", volume: "5.60M" },
    { code: "ISLAMIBANK", company: "Islami Bank BD", ltp: 42.8, change: 1.2, percentChange: 2.88, range52wLow: 32.0, range52wHigh: 46.5, tradeCount: "2,650", valueCr: "19.8", volume: "4.62M" },
    { code: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, range52wLow: 58.0, range52wHigh: 79.5, tradeCount: "3,420", valueCr: "26.1", volume: "3.51M" },
    { code: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, range52wLow: 54.0, range52wHigh: 84.0, tradeCount: "2,410", valueCr: "15.0", volume: "2.40M" },
    { code: "SQURPHARMA", company: "Square Pharmaceuticals", ltp: 226.5, change: 2.1, percentChange: 0.94, range52wLow: 208.0, range52wHigh: 235.5, tradeCount: "5,420", valueCr: "42.8", volume: "1.89M" },
    { code: "BEXIMCO", company: "Beximco Limited", ltp: 115.6, change: 0.0, percentChange: 0.0, range52wLow: 115.6, range52wHigh: 120.0, tradeCount: "2,890", valueCr: "18.3", volume: "1.58M" },
    { code: "GP", company: "Grameenphone Ltd.", ltp: 312.4, change: 4.8, percentChange: 1.56, range52wLow: 240.0, range52wHigh: 335.0, tradeCount: "3,870", valueCr: "35.6", volume: "1.14M" },
    { code: "BATBC", company: "British American Tobacco", ltp: 388.9, change: -3.5, percentChange: -0.89, range52wLow: 350.0, range52wHigh: 450.0, tradeCount: "3,650", valueCr: "24.9", volume: "640K" },
    { code: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, range52wLow: 640.0, range52wHigh: 850.0, tradeCount: "3,110", valueCr: "21.5", volume: "310K" },
  ],
}

interface TopSharesTableProps {
  onSelectStock?: (ticker: string) => void
}

export function TopSharesTable({ onSelectStock }: TopSharesTableProps) {
  const [tab, setTab] = React.useState<TopCategory>("trade")
  const items = SHARES_DATA[tab]

  return (
    <div className="flex w-full flex-col rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-black dark:text-white">Top 10 Shares</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Top actively traded instruments on the Dhaka Stock Exchange sorted by trades, turnover value, or share volume
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-6 text-xs font-mono">
          {(
            [
              { key: "trade", label: "By Trade" },
              { key: "value", label: "By Value" },
              { key: "volume", label: "By Volume" },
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

      {/* Table */}
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-black/5 dark:border-white/5 text-[#52525B] dark:text-zinc-400 font-sans font-medium text-[11px]">
              <th className="py-2.5 pl-2">Trading Code</th>
              <th className="py-2.5 text-right">LTP / Change %</th>
              <th className="py-2.5 text-center px-4">Moving Range (52w)</th>
              <th className="py-2.5 text-right pr-2">
                {tab === "trade" ? "Trades" : tab === "value" ? "Value (Cr)" : "Volume"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {items.map((item) => {
              const isPos = item.change > 0
              const isZero = item.change === 0
              const rangePct = Math.min(
                100,
                Math.max(
                  0,
                  ((item.ltp - item.range52wLow) / (item.range52wHigh - item.range52wLow)) * 100
                )
              )

              return (
                <tr
                  key={item.code}
                  onClick={() => onSelectStock?.(item.code)}
                  className="cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                >
                  {/* Code & Company */}
                  <td className="py-3 pl-2">
                    <span className="font-bold text-black dark:text-white block">{item.code}</span>
                    <span className="font-sans text-[10px] text-[#52525B] dark:text-zinc-400 block truncate max-w-[140px]">
                      {item.company}
                    </span>
                  </td>

                  {/* LTP & Change */}
                  <td className="py-3 text-right">
                    <span className="font-bold text-black dark:text-white block">৳ {item.ltp.toFixed(2)}</span>
                    <span
                      className={`text-[11px] font-semibold ${
                        isZero
                          ? "text-[#A1A1AA] dark:text-zinc-400"
                          : isPos
                          ? "text-[#1B867F] dark:text-[#b7ff64]"
                          : "text-[#dc2626] dark:text-[#ff2c2c]"
                      }`}
                    >
                      {isZero ? "" : isPos ? "+" : ""}
                      {item.change.toFixed(2)} ({isZero ? "" : isPos ? "+" : ""}
                      {item.percentChange.toFixed(2)}%)
                    </span>
                  </td>

                  {/* 52w Range Visual Bar */}
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-between text-[10px] text-[#A1A1AA] dark:text-zinc-500 mb-1">
                      <span>৳{item.range52wLow}</span>
                      <span>৳{item.range52wHigh}</span>
                    </div>
                    <div className="relative h-1.5 w-full rounded-full bg-[#F4F5FA] dark:bg-[#000c0c] border border-black/5 dark:border-white/5">
                      <div
                        className="absolute top-0 bottom-0 left-0 rounded-full bg-zinc-300 dark:bg-zinc-700"
                        style={{ width: "100%" }}
                      />
                      <div
                        className={`absolute top-1/2 -translate-y-1/2 size-2.5 rounded-full ring-2 ring-white dark:ring-[#000c0c] ${
                          isPos ? "bg-[#1B867F] dark:bg-[#b7ff64]" : "bg-[#dc2626] dark:bg-[#ff2c2c]"
                        }`}
                        style={{ left: `calc(${rangePct}% - 5px)` }}
                      />
                    </div>
                  </td>

                  {/* Metric Value */}
                  <td className="py-3 text-right pr-2 font-bold text-black dark:text-zinc-200">
                    {tab === "trade"
                      ? item.tradeCount
                      : tab === "value"
                      ? `৳ ${item.valueCr}`
                      : item.volume}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
