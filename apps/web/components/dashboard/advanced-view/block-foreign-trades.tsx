"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

type TradeCategory = "block" | "foreign"

interface BlockTradeItem {
  ticker: string
  company: string
  ltp: number
  change: number
  percentChange: number
  tradedValue: string
  quantity: string
}

const TRADES_DATA: Record<TradeCategory, BlockTradeItem[]> = {
  block: [
    { ticker: "GP", company: "Grameenphone Ltd.", ltp: 312.4, change: 4.8, percentChange: 1.56, tradedValue: "৳ 18.40 Cr", quantity: "589,000" },
    { ticker: "SQURPHARMA", company: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94, tradedValue: "৳ 14.25 Cr", quantity: "629,000" },
    { ticker: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, tradedValue: "৳ 11.80 Cr", quantity: "1,730,000" },
    { ticker: "BATBC", company: "British American Tob.", ltp: 388.9, change: -3.5, percentChange: -0.89, tradedValue: "৳ 9.60 Cr", quantity: "246,800" },
    { ticker: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, tradedValue: "৳ 8.40 Cr", quantity: "120,800" },
    { ticker: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, tradedValue: "৳ 6.90 Cr", quantity: "928,600" },
    { ticker: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, tradedValue: "৳ 5.40 Cr", quantity: "1,888,000" },
  ],
  foreign: [
    { ticker: "SQURPHARMA", company: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94, tradedValue: "৳ 24.80 Cr", quantity: "1,095,000" },
    { ticker: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, tradedValue: "৳ 19.50 Cr", quantity: "2,859,000" },
    { ticker: "GP", company: "Grameenphone Ltd.", ltp: 312.4, change: 4.8, percentChange: 1.56, tradedValue: "৳ 16.20 Cr", quantity: "518,500" },
    { ticker: "BATBC", company: "British American Tob.", ltp: 388.9, change: -3.5, percentChange: -0.89, tradedValue: "৳ 12.40 Cr", quantity: "318,800" },
    { ticker: "RENATA", company: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88, tradedValue: "৳ 10.10 Cr", quantity: "145,300" },
    { ticker: "ISLAMIBANK", company: "Islami Bank PLC", ltp: 42.8, change: 1.2, percentChange: 2.88, tradedValue: "৳ 7.80 Cr", quantity: "1,822,000" },
    { ticker: "LHBL", company: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48, tradedValue: "৳ 5.90 Cr", quantity: "794,000" },
  ],
}

export function BlockForeignTrades({ onSelectStock }: { onSelectStock?: (ticker: string) => void }) {
  const [tab, setTab] = React.useState<TradeCategory>("block")
  const items = TRADES_DATA[tab]

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header with Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">
            {tab === "block" ? "Block Market" : "Foreign Portfolio"}
          </h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Off-market negotiated block transactions and foreign institutional portfolio flow
            </TooltipContent>
          </Tooltip>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-3 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setTab("block")}
            className={`relative pb-1 font-bold transition-all ${
              tab === "block"
                ? "text-[#1B867F] dark:text-[#b7ff64]"
                : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
            }`}
          >
            Block Trades
            {tab === "block" && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setTab("foreign")}
            className={`relative pb-1 font-bold transition-all ${
              tab === "foreign"
                ? "text-[#1B867F] dark:text-[#b7ff64]"
                : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
            }`}
          >
            Foreign Trades
            {tab === "foreign" && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
            )}
          </button>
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
              <th className="py-2 text-right pr-2">Turnover Value</th>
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
                    <span className="font-sans text-[10px] text-[#52525B] dark:text-zinc-400 block truncate max-w-[130px]">
                      {stock.company}
                    </span>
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
                  <td className="py-2.5 text-right pr-2 font-bold text-black dark:text-white">
                    {stock.tradedValue}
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
