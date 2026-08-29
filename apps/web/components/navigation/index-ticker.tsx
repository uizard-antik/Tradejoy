"use client"

import * as React from "react"
import { MarketIndexData, MarketIndexId } from "./types"
import { useLanguage } from "./language-context"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  TradeUpIcon,
  TradeDownIcon,
} from "@hugeicons/core-free-icons"

const INDICES_DATA: Record<MarketIndexId, MarketIndexData> = {
  DSEX: {
    id: "DSEX",
    name: "DSEX Broad",
    nameBn: "ডিএসইএক্স সূচক",
    value: 5842.15,
    change: 18.4,
    percentChange: 0.32,
    volume: "৳ 642.8 Cr",
    trades: "148,290",
    status: "up",
  },
  DS30: {
    id: "DS30",
    name: "DS30 Bluechip",
    nameBn: "ডিএস৩০ ব্লুচিপ",
    value: 2114.8,
    change: 7.65,
    percentChange: 0.36,
    volume: "৳ 385.2 Cr",
    trades: "82,140",
    status: "up",
  },
  DSES: {
    id: "DSES",
    name: "DSES Shariah",
    nameBn: "ডিএসইএস শরীয়াহ",
    value: 1280.4,
    change: -2.1,
    percentChange: -0.16,
    volume: "৳ 189.5 Cr",
    trades: "41,560",
    status: "down",
  },
}

const INDEX_KEYS: MarketIndexId[] = ["DSEX", "DS30", "DSES"]

export function IndexTicker() {
  const [indexPointer, setIndexPointer] = React.useState(0)
  const { language, t } = useLanguage()

  // Auto-slide every 5 seconds (5000ms)
  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndexPointer((prev) => (prev + 1) % INDEX_KEYS.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const selectedIndexKey = INDEX_KEYS[indexPointer] ?? "DSEX"
  const current = INDICES_DATA[selectedIndexKey]
  const isPositive = current.change >= 0

  return (
    <div className="relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-[#0d1818]/90 px-3.5 py-1.5 shadow-inner backdrop-blur-md transition-all hover:border-white/20">
      {/* Index Badge with active indicator */}
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-lg bg-[#163a38] px-2.5 py-1 font-mono text-xs font-bold text-[#b7ff64] shadow-sm ring-1 ring-[#b7ff64]/30">
          <span className="size-1.5 animate-pulse rounded-full bg-[#b7ff64]" />
          {current.id}
        </span>
      </div>

      {/* Index Values with Smooth Keyed Transition */}
      <div key={current.id} className="flex items-center gap-3 animate-in fade-in slide-in-from-bottom-1 duration-300">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold tracking-tight text-white">
              {current.value.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            <span
              className={`flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                isPositive
                  ? "bg-[#b7ff64]/10 text-[#b7ff64]"
                  : "bg-[#ff2c2c]/10 text-[#ff2c2c]"
              }`}
            >
              <HugeiconsIcon
                icon={isPositive ? TradeUpIcon : TradeDownIcon}
                strokeWidth={2.5}
                className="size-3"
              />
              {isPositive ? "+" : ""}
              {current.change.toFixed(2)} ({isPositive ? "+" : ""}
              {current.percentChange.toFixed(2)}%)
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-zinc-400">
            <span className="font-medium text-zinc-300">
              {language === "bn" ? current.nameBn : current.name}
            </span>
            <span className="text-zinc-600">•</span>
            <span>Vol: {current.volume}</span>
          </div>
        </div>
      </div>

      {/* 3 Step Indicator Dots */}
      <div className="flex items-center gap-1 pl-1">
        {INDEX_KEYS.map((key, i) => (
          <button
            key={key}
            type="button"
            aria-label={`Switch to ${key}`}
            onClick={() => setIndexPointer(i)}
            className={`transition-all duration-300 rounded-full ${
              indexPointer === i
                ? "w-3 h-1 bg-[#b7ff64] shadow-[0_0_6px_#b7ff64]"
                : "size-1 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
