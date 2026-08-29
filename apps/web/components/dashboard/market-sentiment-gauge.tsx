"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface MarketSentimentGaugeProps {
  score?: number // 0 (Extremely Bearish) to 100 (Extremely Bullish)
}

export function MarketSentimentGauge({ score = 68 }: MarketSentimentGaugeProps) {
  // Angle maps 0 -> -90 deg (left/bearish) to 100 -> +90 deg (right/bullish)
  const angle = -90 + (score / 100) * 180

  const getSentimentLabel = (s: number) => {
    if (s < 30) return { text: "Extreme Bearish", color: "text-[#dc2626] dark:text-[#ff2c2c]" }
    if (s < 45) return { text: "Moderate Bearish", color: "text-amber-600 dark:text-orange-400" }
    if (s <= 55) return { text: "Neutral Sentiment", color: "text-amber-500 dark:text-yellow-300" }
    if (s < 75) return { text: "Moderate Bullish", color: "text-[#1B867F] dark:text-[#b7ff64]" }
    return { text: "Extreme Bullish", color: "text-[#1B867F] dark:text-[#b7ff64]" }
  }

  const sentiment = getSentimentLabel(score)

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <h3 className="text-sm font-bold text-black dark:text-white">Market Sentiment</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Calculated using DSE advance/decline ratios, RSI breadth, and turnover velocity
            </TooltipContent>
          </Tooltip>
        </div>
        <span className={`font-mono text-xs font-bold ${sentiment.color}`}>
          {score}/100
        </span>
      </div>

      {/* Gauge Canvas */}
      <div className="relative my-2 flex flex-col items-center justify-center">
        <svg viewBox="0 0 220 120" className="w-full max-w-[220px] overflow-visible">
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="35%" stopColor="#f59e0b" />
              <stop offset="65%" stopColor="#1B867F" />
              <stop offset="100%" stopColor="#22c55e" />
            </linearGradient>
            <filter id="needleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor="#000000" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Background Track Arc */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke="currentColor"
            className="text-black/10 dark:text-white/10"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Colored Gradient Arc */}
          <path
            d="M 20 110 A 90 90 0 0 1 200 110"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Gauge Needle Pointer with Pivot */}
          <g transform={`rotate(${angle} 110 110)`} className="transition-transform duration-700 ease-out">
            <line
              x1="110"
              y1="110"
              x2="35"
              y2="110"
              stroke="currentColor"
              className="text-black dark:text-white"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#needleGlow)"
            />
            <circle cx="110" cy="110" r="7" className="fill-black dark:fill-white" />
            <circle cx="110" cy="110" r="3.5" className="fill-white dark:fill-[#000c0c]" />
          </g>
        </svg>

        {/* Dynamic Sentiment Status */}
        <div className="mt-1 text-center font-mono text-xs font-semibold text-[#52525B] dark:text-zinc-300">
          {sentiment.text}
        </div>
      </div>

      {/* Footer Range Labels */}
      <div className="flex items-center justify-between text-xs font-semibold text-[#52525B] dark:text-zinc-400 border-t border-black/5 dark:border-white/5 pt-2">
        <span className="text-[#dc2626] dark:text-[#ff2c2c]">Bearish</span>
        <span className="text-[#1B867F] dark:text-[#b7ff64]">Bullish</span>
      </div>
    </div>
  )
}
