"use client"

import * as React from "react"
import { useLanguage } from "./language-context"
import { StockQuote } from "./types"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { Badge } from "@workspace/ui/components/badge"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  Search01Icon,
  TradeUpIcon,
  TradeDownIcon,
  StarIcon,
  ArrowRight01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons"

const POPULAR_STOCKS: StockQuote[] = [
  {
    ticker: "GP",
    companyName: "Grameenphone Ltd.",
    sector: "Telecommunication",
    ltp: 312.4,
    change: 4.8,
    percentChange: 1.56,
    volume: "1.42M",
    high: 315.0,
    low: 308.2,
    ycp: 307.6,
  },
  {
    ticker: "SQURPHARMA",
    companyName: "Square Pharmaceuticals PLC",
    sector: "Pharmaceuticals",
    ltp: 226.5,
    change: 2.1,
    percentChange: 0.94,
    volume: "980K",
    high: 228.0,
    low: 224.5,
    ycp: 224.4,
  },
  {
    ticker: "BATBC",
    companyName: "British American Tobacco BD",
    sector: "Food & Allied",
    ltp: 388.9,
    change: -3.5,
    percentChange: -0.89,
    volume: "640K",
    high: 395.0,
    low: 386.0,
    ycp: 392.4,
  },
  {
    ticker: "BRACBANK",
    companyName: "BRAC Bank PLC",
    sector: "Banking",
    ltp: 68.2,
    change: 1.4,
    percentChange: 2.1,
    volume: "3.25M",
    high: 69.0,
    low: 66.8,
    ycp: 66.8,
  },
  {
    ticker: "RENATA",
    companyName: "Renata PLC",
    sector: "Pharmaceuticals",
    ltp: 695.0,
    change: -6.2,
    percentChange: -0.88,
    volume: "120K",
    high: 705.0,
    low: 692.0,
    ycp: 701.2,
  },
  {
    ticker: "BEXIMCO",
    companyName: "Beximco Ltd.",
    sector: "Diversified",
    ltp: 115.6,
    change: 0.0,
    percentChange: 0.0,
    volume: "450K",
    high: 115.6,
    low: 115.6,
    ycp: 115.6,
  },
  {
    ticker: "LHBL",
    companyName: "LafargeHolcim Bangladesh",
    sector: "Cement",
    ltp: 74.3,
    change: 1.8,
    percentChange: 2.48,
    volume: "2.10M",
    high: 75.0,
    low: 72.5,
    ycp: 72.5,
  },
  {
    ticker: "CITYBANK",
    companyName: "The City Bank Limited",
    sector: "Banking",
    ltp: 28.6,
    change: 0.7,
    percentChange: 2.51,
    volume: "4.80M",
    high: 29.0,
    low: 27.9,
    ycp: 27.9,
  },
]

interface StockSearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectStock?: (stock: StockQuote) => void
}

export function StockSearchDialog({
  open,
  onOpenChange,
  onSelectStock,
}: StockSearchDialogProps) {
  const [query, setQuery] = React.useState("")
  const { t } = useLanguage()

  const filteredStocks = React.useMemo(() => {
    if (!query.trim()) return POPULAR_STOCKS
    const q = query.toLowerCase()
    return POPULAR_STOCKS.filter(
      (s) =>
        s.ticker.toLowerCase().includes(q) ||
        s.companyName.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-white/10 bg-[#0d1818]/95 p-0 shadow-2xl backdrop-blur-xl sm:max-w-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>{t.searchStocks}</DialogTitle>
        </DialogHeader>

        {/* Search Header Input */}
        <div className="flex items-center border-b border-white/10 px-4 py-3.5">
          <HugeiconsIcon
            icon={Search01Icon}
            className="size-5 text-[#b7ff64]"
            strokeWidth={2}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="ml-3 flex-1 bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
            autoFocus
          />
          <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
              ESC
            </kbd>
          </div>
        </div>

        {/* Categories / Quick Filters */}
        <div className="flex items-center gap-2 border-b border-white/5 bg-[#000c0c]/40 px-4 py-2 text-xs">
          <span className="flex items-center gap-1 text-[11px] font-medium text-zinc-400">
            <HugeiconsIcon icon={SparklesIcon} className="size-3.5 text-[#b7ff64]" />
            Trending:
          </span>
          {["Pharmaceuticals", "Banking", "Telecommunication", "Cement"].map(
            (sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setQuery(sec)}
                className="rounded-md border border-white/5 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300 hover:border-[#b7ff64]/40 hover:text-[#b7ff64]"
              >
                {sec}
              </button>
            )
          )}
        </div>

        {/* Stock List Results */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filteredStocks.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500">
              No DSE stock companies match &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-1">
              {filteredStocks.map((stock) => {
                const isPos = stock.change >= 0
                return (
                  <div
                    key={stock.ticker}
                    onClick={() => {
                      onSelectStock?.(stock)
                      onOpenChange(false)
                    }}
                    className="group flex cursor-pointer items-center justify-between rounded-lg p-2.5 transition-all hover:bg-[#163a38]/60"
                  >
                    {/* Left: Ticker & Name */}
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-[#000c0c] font-mono text-xs font-bold text-white group-hover:border-[#b7ff64]/50 group-hover:text-[#b7ff64]">
                        {stock.ticker.slice(0, 3)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-white group-hover:text-[#b7ff64]">
                            {stock.ticker}
                          </span>
                          <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-zinc-400">
                            {stock.sector}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400">{stock.companyName}</p>
                      </div>
                    </div>

                    {/* Right: LTP & Percentage Change */}
                    <div className="flex items-center gap-4 text-right">
                      <div>
                        <div className="font-mono text-xs font-semibold text-white">
                          ৳ {stock.ltp.toFixed(2)}
                        </div>
                        <div
                          className={`flex items-center justify-end gap-0.5 font-mono text-[11px] font-medium ${
                            isPos ? "text-[#b7ff64]" : "text-[#ff2c2c]"
                          }`}
                        >
                          <HugeiconsIcon
                            icon={isPos ? TradeUpIcon : TradeDownIcon}
                            className="size-3"
                          />
                          {isPos ? "+" : ""}
                          {stock.percentChange.toFixed(2)}%
                        </div>
                      </div>

                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="size-4 text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-[#b7ff64]"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
