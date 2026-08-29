"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

type FilterTab = "gainers" | "losers" | "value" | "volume" | "trade"

interface SparklineStock {
  ticker: string
  company: string
  ltp: number
  change: number
  percentChange: number
  trades: string
  sparkline: string // SVG path
}

const STOCKS_BY_CATEGORY: Record<FilterTab, SparklineStock[]> = {
  gainers: [
    { ticker: "BEACONPHAR", company: "Beacon Pharma", ltp: 248.5, change: 7.7, percentChange: 3.2, trades: "3,890", sparkline: "M0,18 Q15,14 30,15 T60,8 T90,3" },
    { ticker: "ISLAMIBANK", company: "Islami Bank PLC", ltp: 42.8, change: 1.2, percentChange: 2.88, trades: "2,650", sparkline: "M0,17 Q15,13 30,14 T60,6 T90,2" },
    { ticker: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, trades: "4,110", sparkline: "M0,16 Q15,12 30,10 T60,7 T90,4" },
    { ticker: "LHBL", company: "LafargeHolcim", ltp: 74.3, change: 1.8, percentChange: 2.48, trades: "3,420", sparkline: "M0,18 Q15,15 30,12 T60,5 T90,3" },
    { ticker: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, trades: "4,890", sparkline: "M0,15 Q15,11 30,13 T60,6 T90,2" },
    { ticker: "JAMUNABANK", company: "Jamuna Bank", ltp: 24.5, change: 0.5, percentChange: 2.08, trades: "1,940", sparkline: "M0,16 Q15,14 30,11 T60,8 T90,4" },
    { ticker: "GP", company: "Grameenphone", ltp: 312.4, change: 4.8, percentChange: 1.56, trades: "3,870", sparkline: "M0,17 Q15,12 30,10 T60,5 T90,3" },
  ],
  losers: [
    { ticker: "SUMITPOWER", company: "Summit Power", ltp: 24.2, change: -0.8, percentChange: -3.2, trades: "1,820", sparkline: "M0,3 Q15,7 30,6 T60,14 T90,18" },
    { ticker: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, trades: "2,410", sparkline: "M0,4 Q15,8 30,11 T60,15 T90,17" },
    { ticker: "GENEXIL", company: "Genex Infosys", ltp: 42.1, change: -0.6, percentChange: -1.4, trades: "1,450", sparkline: "M0,5 Q15,9 30,10 T60,13 T90,18" },
    { ticker: "PUBALIBANK", company: "Pubali Bank", ltp: 29.8, change: -0.4, percentChange: -1.32, trades: "1,290", sparkline: "M0,4 Q15,6 30,9 T60,14 T90,17" },
    { ticker: "BATBC", company: "British American Tob.", ltp: 388.9, change: -3.5, percentChange: -0.89, trades: "3,650", sparkline: "M0,6 Q15,8 30,12 T60,14 T90,18" },
    { ticker: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, trades: "3,110", sparkline: "M0,5 Q15,9 30,11 T60,15 T90,17" },
    { ticker: "TITASGAS", company: "Titas Gas", ltp: 28.1, change: -0.25, percentChange: -0.88, trades: "980", sparkline: "M0,6 Q15,8 30,10 T60,14 T90,17" },
  ],
  value: [
    { ticker: "SQURPHARMA", company: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94, trades: "5,420", sparkline: "M0,14 Q15,10 30,11 T60,6 T90,3" },
    { ticker: "BRACBANK", company: "BRAC Bank", ltp: 68.2, change: 1.4, percentChange: 2.1, trades: "4,890", sparkline: "M0,15 Q15,11 30,13 T60,6 T90,2" },
    { ticker: "GP", company: "Grameenphone", ltp: 312.4, change: 4.8, percentChange: 1.56, trades: "3,870", sparkline: "M0,17 Q15,12 30,10 T60,5 T90,3" },
    { ticker: "CITYBANK", company: "City Bank", ltp: 28.6, change: 0.7, percentChange: 2.51, trades: "4,110", sparkline: "M0,16 Q15,12 30,10 T60,7 T90,4" },
    { ticker: "LHBL", company: "LafargeHolcim", ltp: 74.3, change: 1.8, percentChange: 2.48, trades: "3,420", sparkline: "M0,18 Q15,15 30,12 T60,5 T90,3" },
    { ticker: "BATBC", company: "British American Tob.", ltp: 388.9, change: -3.5, percentChange: -0.89, trades: "3,650", sparkline: "M0,6 Q15,8 30,12 T60,14 T90,18" },
    { ticker: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, trades: "3,110", sparkline: "M0,5 Q15,9 30,11 T60,15 T90,17" },
  ],
  volume: [
    { ticker: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, trades: "4,110", sparkline: "M0,16 Q15,12 30,10 T60,7 T90,4" },
    { ticker: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, trades: "4,890", sparkline: "M0,15 Q15,11 30,13 T60,6 T90,2" },
    { ticker: "ISLAMIBANK", company: "Islami Bank BD", ltp: 42.8, change: 1.2, percentChange: 2.88, trades: "2,650", sparkline: "M0,17 Q15,13 30,14 T60,6 T90,2" },
    { ticker: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, trades: "3,420", sparkline: "M0,18 Q15,15 30,12 T60,5 T90,3" },
    { ticker: "ABBANK", company: "AB Bank PLC", ltp: 11.2, change: 0.1, percentChange: 0.9, trades: "1,880", sparkline: "M0,14 Q15,12 30,11 T60,8 T90,4" },
    { ticker: "DHAKABANK", company: "Dhaka Bank", ltp: 13.2, change: 0.2, percentChange: 1.54, trades: "2,120", sparkline: "M0,16 Q15,13 30,10 T60,6 T90,3" },
    { ticker: "FORTUNE", company: "Fortune Shoes", ltp: 32.1, change: -0.04, percentChange: -0.12, trades: "1,640", sparkline: "M0,6 Q15,8 30,10 T60,13 T90,16" },
  ],
  trade: [
    { ticker: "SQURPHARMA", company: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94, trades: "5,420", sparkline: "M0,14 Q15,10 30,11 T60,6 T90,3" },
    { ticker: "BRACBANK", company: "BRAC Bank", ltp: 68.2, change: 1.4, percentChange: 2.1, trades: "4,890", sparkline: "M0,15 Q15,11 30,13 T60,6 T90,2" },
    { ticker: "CITYBANK", company: "City Bank", ltp: 28.6, change: 0.7, percentChange: 2.51, trades: "4,110", sparkline: "M0,16 Q15,12 30,10 T60,7 T90,4" },
    { ticker: "GP", company: "Grameenphone", ltp: 312.4, change: 4.8, percentChange: 1.56, trades: "3,870", sparkline: "M0,17 Q15,12 30,10 T60,5 T90,3" },
    { ticker: "BATBC", company: "British American Tob.", ltp: 388.9, change: -3.5, percentChange: -0.89, trades: "3,650", sparkline: "M0,6 Q15,8 30,12 T60,14 T90,18" },
    { ticker: "LHBL", company: "LafargeHolcim", ltp: 74.3, change: 1.8, percentChange: 2.48, trades: "3,420", sparkline: "M0,18 Q15,15 30,12 T60,5 T90,3" },
    { ticker: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, trades: "3,110", sparkline: "M0,5 Q15,9 30,11 T60,15 T90,17" },
  ],
}

export function TopEquitiesSparklines({ onSelectStock }: { onSelectStock?: (ticker: string) => void }) {
  const [tab, setTab] = React.useState<FilterTab>("gainers")
  const items = STOCKS_BY_CATEGORY[tab]

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header with Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Top Equities</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Ranked equities with intraday price sparklines
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-3 text-[11px] font-mono">
          {(
            [
              { key: "gainers", label: "Top Gainers" },
              { key: "losers", label: "Top Losers" },
              { key: "value", label: "Top Value" },
              { key: "volume", label: "Top Volume" },
              { key: "trade", label: "Top Trade" },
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
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-black/5 dark:border-white/5 text-[#52525B] dark:text-zinc-500 font-sans text-[10.5px]">
              <th className="py-2 pl-2">Trading Code</th>
              <th className="py-2 text-right">LTP</th>
              <th className="py-2 text-right">Change %</th>
              <th className="py-2 text-right">Trades</th>
              <th className="py-2 text-right pr-2">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/5">
            {items.map((stock) => {
              const isPos = stock.change >= 0
              return (
                <tr
                  key={stock.ticker}
                  onClick={() => onSelectStock?.(stock.ticker)}
                  className="cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <td className="py-2.5 pl-2 font-bold text-black dark:text-white">
                    <span>{stock.ticker}</span>
                  </td>
                  <td className="py-2.5 text-right text-[#52525B] dark:text-zinc-300 font-semibold">
                    ৳{stock.ltp.toFixed(1)}
                  </td>
                  <td
                    className={`py-2.5 text-right font-bold ${
                      isPos ? "text-[#1B867F] dark:text-[#00e699]" : "text-[#dc2626] dark:text-[#ff4d4d]"
                    }`}
                  >
                    {isPos ? "+" : ""}
                    {stock.percentChange.toFixed(2)}%
                  </td>
                  <td className="py-2.5 text-right text-[#52525B] dark:text-zinc-400">{stock.trades}</td>
                  <td className="py-2.5 text-right pr-2">
                    <div className="inline-block h-5 w-20">
                      <svg viewBox="0 0 90 20" className="h-full w-full">
                        <path
                          d={`${stock.sparkline} L90,20 L0,20 Z`}
                          fill={isPos ? "rgba(27,134,127,0.15)" : "rgba(220,38,38,0.15)"}
                        />
                        <path
                          d={stock.sparkline}
                          fill="none"
                          stroke={isPos ? "#1B867F" : "#dc2626"}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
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
