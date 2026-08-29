"use client"

import * as React from "react"

interface MarqueeStock {
  ticker: string
  name: string
  ltp: number
  change: number
  percentChange: number
}

const DEFAULT_MARQUEE_STOCKS: MarqueeStock[] = [
  { ticker: "ACI", name: "ACI Limited", ltp: 168.5, change: 0.7, percentChange: 0.42 },
  { ticker: "BRACBANK", name: "BRAC Bank PLC", ltp: 78.6, change: 2.4, percentChange: 3.15 },
  { ticker: "CITYBANK", name: "City Bank PLC", ltp: 27.0, change: 0.2, percentChange: 0.75 },
  { ticker: "DHAKABANK", name: "Dhaka Bank", ltp: 13.2, change: 0.2, percentChange: 1.54 },
  { ticker: "EBL", name: "Eastern Bank", ltp: 26.4, change: 0.3, percentChange: 1.15 },
  { ticker: "FORTUNE", name: "Fortune Shoes", ltp: 32.1, change: -0.04, percentChange: -0.12 },
  { ticker: "GP", name: "Grameenphone", ltp: 266.1, change: 0.0, percentChange: 0.0 },
  { ticker: "HEIDELBCEM", name: "Heidelberg Cement", ltp: 215.4, change: 2.55, percentChange: 1.2 },
  { ticker: "IFIC", name: "IFIC Bank PLC", ltp: 5.7, change: 0.0, percentChange: 0.0 },
  { ticker: "JAMUNABANK", name: "Jamuna Bank", ltp: 24.5, change: 0.5, percentChange: 2.08 },
  { ticker: "KOHINOOR", name: "Kohinoor Chemical", ltp: 435.0, change: 0.0, percentChange: 0.0 },
  { ticker: "SQURPHARMA", name: "Square Pharma", ltp: 226.5, change: 2.1, percentChange: 0.94 },
  { ticker: "BATBC", name: "BAT Bangladesh", ltp: 388.9, change: -3.5, percentChange: -0.89 },
  { ticker: "RENATA", name: "Renata PLC", ltp: 695.0, change: -6.2, percentChange: -0.88 },
  { ticker: "LHBL", name: "LafargeHolcim BD", ltp: 74.3, change: 1.8, percentChange: 2.48 },
  { ticker: "BEXIMCO", name: "Beximco Ltd.", ltp: 115.6, change: 0.0, percentChange: 0.0 },
]

interface CompanyTickerMarqueeProps {
  stocks?: MarqueeStock[]
  onSelectStock?: (ticker: string) => void
}

export function CompanyTickerMarquee({
  stocks = DEFAULT_MARQUEE_STOCKS,
  onSelectStock,
}: CompanyTickerMarqueeProps) {
  // Duplicate array for seamless infinite looping
  const marqueeItems = [...stocks, ...stocks]

  return (
    <div className="relative flex w-full items-center overflow-hidden py-0.5">
      {/* Left and Right Fade Overlays matching page background */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[var(--canvas-void)] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[var(--canvas-void)] to-transparent z-10" />

      {/* Infinite Scrolling Track */}
      <div className="animate-ticker-marquee flex items-center gap-2.5 pl-2.5">
        {marqueeItems.map((item, idx) => {
          const isPos = item.change > 0
          const isNeg = item.change < 0
          const isFlat = item.change === 0

          return (
            <button
              key={`${item.ticker}-${idx}`}
              type="button"
              onClick={() => onSelectStock?.(item.ticker)}
              className="flex items-center gap-2.5 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 backdrop-blur-xl px-3.5 py-2 shadow-sm dark:shadow-lg transition-all hover:scale-[1.03] hover:border-[#1B867F]/40 dark:hover:border-[#b7ff64]/40 hover:bg-[#E0ECEB]/60 dark:hover:bg-[#163a38]/80 cursor-pointer shrink-0 outline-none text-left"
            >
              {/* Left Trend Icon (Double Chevron / Flat Bar) */}
              <div className="flex items-center justify-center shrink-0">
                {isPos && (
                  <svg
                    viewBox="0 0 16 16"
                    className="size-4 text-[#1B867F] dark:text-[#b7ff64]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 8l4-4 4 4" />
                    <path d="M4 12l4-4 4 4" />
                  </svg>
                )}

                {isNeg && (
                  <svg
                    viewBox="0 0 16 16"
                    className="size-4 text-[#dc2626] dark:text-[#ff2c2c]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4l4 4 4-4" />
                    <path d="M4 8l4 4 4-4" />
                  </svg>
                )}

                {isFlat && (
                  <svg
                    viewBox="0 0 16 16"
                    className="size-4 text-[#A1A1AA] dark:text-zinc-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <line x1="3" y1="6" x2="13" y2="6" />
                    <line x1="3" y1="10" x2="13" y2="10" />
                  </svg>
                )}
              </div>

              {/* Ticker Name & Price/Percent */}
              <div className="flex flex-col font-mono leading-tight">
                <span className="text-xs font-bold text-black dark:text-white tracking-wide">
                  {item.ticker}
                </span>
                <div className="flex items-center gap-1 text-[10.5px]">
                  <span className="text-[#52525B] dark:text-zinc-300 font-medium">
                    {item.ltp.toFixed(2)}
                  </span>
                  <span
                    className={`font-semibold ${
                      isPos
                        ? "text-[#1B867F] dark:text-[#b7ff64]"
                        : isNeg
                        ? "text-[#dc2626] dark:text-[#ff2c2c]"
                        : "text-[#A1A1AA] dark:text-zinc-400"
                    }`}
                  >
                    {isPos ? "+" : ""}
                    {item.percentChange.toFixed(2)}%
                  </span>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
