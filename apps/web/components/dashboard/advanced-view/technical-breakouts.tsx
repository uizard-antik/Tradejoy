"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface TechnicalStock {
  ticker: string
  company: string
  ltp: number
  change: number
  percentChange: number
  benchmarkValue: string
}

const HIGH_LOW_DATA: Record<"high" | "low", TechnicalStock[]> = {
  high: [
    { ticker: "BEACONPHAR", company: "Beacon Pharma", ltp: 248.5, change: 7.7, percentChange: 3.2, benchmarkValue: "৳ 250.0" },
    { ticker: "CITYBANK", company: "City Bank PLC", ltp: 28.6, change: 0.7, percentChange: 2.51, benchmarkValue: "৳ 29.0" },
    { ticker: "LHBL", company: "LafargeHolcim", ltp: 74.3, change: 1.8, percentChange: 2.48, benchmarkValue: "৳ 75.5" },
    { ticker: "BRACBANK", company: "BRAC Bank PLC", ltp: 68.2, change: 1.4, percentChange: 2.1, benchmarkValue: "৳ 69.8" },
    { ticker: "JAMUNABANK", company: "Jamuna Bank", ltp: 24.5, change: 0.5, percentChange: 2.08, benchmarkValue: "৳ 25.0" },
  ],
  low: [
    { ticker: "SUMITPOWER", company: "Summit Power", ltp: 24.2, change: -0.8, percentChange: -3.2, benchmarkValue: "৳ 23.8" },
    { ticker: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, benchmarkValue: "৳ 61.5" },
    { ticker: "GENEXIL", company: "Genex Infosys", ltp: 42.1, change: -0.6, percentChange: -1.4, benchmarkValue: "৳ 41.0" },
    { ticker: "PUBALIBANK", company: "Pubali Bank", ltp: 29.8, change: -0.4, percentChange: -1.32, benchmarkValue: "৳ 29.2" },
    { ticker: "TITASGAS", company: "Titas Gas", ltp: 28.1, change: -0.25, percentChange: -0.88, benchmarkValue: "৳ 27.5" },
  ],
}

const EMA_RSI_DATA: Record<"ema" | "rsi", TechnicalStock[]> = {
  ema: [
    { ticker: "SQURPHARMA", company: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94, benchmarkValue: "+8.4% above" },
    { ticker: "BRACBANK", company: "BRAC Bank", ltp: 68.2, change: 1.4, percentChange: 2.1, benchmarkValue: "+6.2% above" },
    { ticker: "GP", company: "Grameenphone", ltp: 312.4, change: 4.8, percentChange: 1.56, benchmarkValue: "+5.1% above" },
    { ticker: "CITYBANK", company: "City Bank", ltp: 28.6, change: 0.7, percentChange: 2.51, benchmarkValue: "+4.9% above" },
    { ticker: "LHBL", company: "LafargeHolcim", ltp: 74.3, change: 1.8, percentChange: 2.48, benchmarkValue: "+4.2% above" },
  ],
  rsi: [
    { ticker: "BEACONPHAR", company: "Beacon Pharma", ltp: 248.5, change: 7.7, percentChange: 3.2, benchmarkValue: "RSI 74.2 (Overbought)" },
    { ticker: "CITYBANK", company: "City Bank", ltp: 28.6, change: 0.7, percentChange: 2.51, benchmarkValue: "RSI 68.5" },
    { ticker: "SUMITPOWER", company: "Summit Power", ltp: 24.2, change: -0.8, percentChange: -3.2, benchmarkValue: "RSI 28.4 (Oversold)" },
    { ticker: "GENEXIL", company: "Genex Infosys", ltp: 42.1, change: -0.6, percentChange: -1.4, benchmarkValue: "RSI 31.0 (Oversold)" },
    { ticker: "ORIONPHARM", company: "Orion Pharma", ltp: 62.4, change: -1.1, percentChange: -1.73, benchmarkValue: "RSI 33.5" },
  ],
}

export function TechnicalBreakouts({ onSelectStock }: { onSelectStock?: (ticker: string) => void }) {
  const [hlTab, setHlTab] = React.useState<"high" | "low">("high")
  const [techTab, setTechTab] = React.useState<"ema" | "rsi">("ema")

  const hlItems = HIGH_LOW_DATA[hlTab]
  const techItems = EMA_RSI_DATA[techTab]

  return (
    <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-2 w-full">
      {/* Widget 1: 52-Week High / Low Breakouts */}
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold text-black dark:text-white">52-Week Range Breakers</h3>
            <Tooltip>
              <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
                <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                Securities touching or breaking 52-week historical price highs and lows
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => setHlTab("high")}
              className={`relative pb-1 font-bold transition-all ${
                hlTab === "high"
                  ? "text-[#1B867F] dark:text-[#b7ff64]"
                  : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
              }`}
            >
              52w High
              {hlTab === "high" && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setHlTab("low")}
              className={`relative pb-1 font-bold transition-all ${
                hlTab === "low"
                  ? "text-[#1B867F] dark:text-[#b7ff64]"
                  : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
              }`}
            >
              52w Low
              {hlTab === "low" && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/5 text-[#52525B] dark:text-zinc-500 font-sans text-[10.5px]">
                <th className="py-2 pl-2">Trading Code</th>
                <th className="py-2 text-right">LTP</th>
                <th className="py-2 text-right">Change %</th>
                <th className="py-2 text-right pr-2">
                  {hlTab === "high" ? "52w High" : "52w Low"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {hlItems.map((stock) => (
                <tr
                  key={stock.ticker}
                  onClick={() => onSelectStock?.(stock.ticker)}
                  className="cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <td className="py-2.5 pl-2 font-bold text-black dark:text-white">{stock.ticker}</td>
                  <td className="py-2.5 text-right text-[#52525B] dark:text-zinc-300 font-semibold">
                    ৳{stock.ltp.toFixed(1)}
                  </td>
                  <td
                    className={`py-2.5 text-right font-bold ${
                      stock.change >= 0 ? "text-[#1B867F] dark:text-[#00e699]" : "text-[#dc2626] dark:text-[#ff4d4d]"
                    }`}
                  >
                    {stock.change >= 0 ? "+" : ""}
                    {stock.percentChange.toFixed(2)}%
                  </td>
                  <td className="py-2.5 text-right pr-2 font-bold text-[#1B867F] dark:text-[#b7ff64]">
                    {stock.benchmarkValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Widget 2: EMA & RSI Technical Scanner */}
      <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-3">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold text-black dark:text-white">Technical Scanners</h3>
            <Tooltip>
              <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
                <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent side="top" sideOffset={6}>
                Screening securities relative to 200-day Exponential Moving Average and 14-day RSI
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex items-center gap-3 text-[11px] font-mono">
            <button
              type="button"
              onClick={() => setTechTab("ema")}
              className={`relative pb-1 font-bold transition-all ${
                techTab === "ema"
                  ? "text-[#1B867F] dark:text-[#b7ff64]"
                  : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
              }`}
            >
              200 EMA
              {techTab === "ema" && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setTechTab("rsi")}
              className={`relative pb-1 font-bold transition-all ${
                techTab === "rsi"
                  ? "text-[#1B867F] dark:text-[#b7ff64]"
                  : "text-[#52525B] dark:text-zinc-400 hover:text-black dark:hover:text-zinc-200"
              }`}
            >
              RSI Scanner
              {techTab === "rsi" && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-black/5 dark:border-white/5 text-[#52525B] dark:text-zinc-500 font-sans text-[10.5px]">
                <th className="py-2 pl-2">Trading Code</th>
                <th className="py-2 text-right">LTP</th>
                <th className="py-2 text-right">Change %</th>
                <th className="py-2 text-right pr-2">
                  {techTab === "ema" ? "200 EMA Status" : "RSI Reading"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {techItems.map((stock) => (
                <tr
                  key={stock.ticker}
                  onClick={() => onSelectStock?.(stock.ticker)}
                  className="cursor-pointer transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <td className="py-2.5 pl-2 font-bold text-black dark:text-white">{stock.ticker}</td>
                  <td className="py-2.5 text-right text-[#52525B] dark:text-zinc-300 font-semibold">
                    ৳{stock.ltp.toFixed(1)}
                  </td>
                  <td
                    className={`py-2.5 text-right font-bold ${
                      stock.change >= 0 ? "text-[#1B867F] dark:text-[#00e699]" : "text-[#dc2626] dark:text-[#ff4d4d]"
                    }`}
                  >
                    {stock.change >= 0 ? "+" : ""}
                    {stock.percentChange.toFixed(2)}%
                  </td>
                  <td className="py-2.5 text-right pr-2 font-bold text-black dark:text-white">
                    {stock.benchmarkValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
