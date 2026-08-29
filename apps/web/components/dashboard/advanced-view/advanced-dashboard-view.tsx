"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, CallIcon } from "@hugeicons/core-free-icons"

import { AdvancedIndexTrendCard } from "./advanced-index-trend-card"
import { MarketSentimentSteppedBar } from "./market-sentiment-stepped-bar"
import { AdvancedMarketOverview } from "./advanced-market-overview"
import { TopEquitiesSparklines } from "./top-equities-sparklines"
import { SectorTurnoverRanking } from "./sector-turnover-ranking"
import { SectorAdvDecComparison } from "./sector-adv-dec-comparison"
import { BlockForeignTrades } from "./block-foreign-trades"
import { ValuationPEHistogram } from "./valuation-pe-histogram"
import { SectorPETable } from "./sector-pe-table"
import { TechnicalBreakouts } from "./technical-breakouts"

import { MarketValueTreemap } from "@/components/dashboard/market-value-treemap"
import { LatestNewsFeed } from "@/components/dashboard/latest-news-feed"

interface AdvancedDashboardViewProps {
  onSwitchToStandard: () => void
  onSelectStock?: (ticker: string) => void
}

export function AdvancedDashboardView({
  onSwitchToStandard,
  onSelectStock,
}: AdvancedDashboardViewProps) {
  return (
    <div className="flex flex-col gap-[15px] w-full">
      {/* 1. Toggle Banner: Switch to Standard View */}
      <div className="flex w-full items-center justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 px-5 py-3 shadow-sm dark:shadow-xl backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <span className="flex size-2 rounded-full bg-[#1B867F] dark:bg-[#b7ff64] shadow-[0_0_8px_#1B867F] dark:shadow-[0_0_8px_#b7ff64]" />
          <span className="text-sm font-medium text-[#52525B] dark:text-zinc-300">
            Viewing <strong className="text-black dark:text-white font-bold">Advanced Analytics</strong>. Need a streamlined view?
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchToStandard}
          className="group flex items-center gap-2 rounded-full bg-[#1B867F] dark:bg-[#b7ff64] px-4 py-1.5 text-xs font-bold text-white dark:text-black shadow-sm dark:shadow-lg transition-all hover:bg-[#156d67] dark:hover:bg-[#92e237] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>Standard View</span>
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {/* 2. Top Main Grid: 75% Left (Index Value with right metrics) | 25% Right (Stepped Sentiment + Donut) */}
      <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-12 w-full items-stretch">
        {/* Left 75% Column */}
        <div className="lg:col-span-9 xl:col-span-9 flex flex-col w-full h-full">
          <AdvancedIndexTrendCard />
        </div>

        {/* Right 25% Column */}
        <div className="lg:col-span-3 xl:col-span-3 flex flex-col gap-[15px] w-full h-full justify-between">
          <div className="flex-1">
            <MarketSentimentSteppedBar score={50} />
          </div>
          <div className="flex-1">
            <AdvancedMarketOverview gainers={182} unchanged={70} losers={145} />
          </div>
        </div>
      </div>

      {/* 3. Row 2: 2-Column Grid (Left: Top Equities Sparklines | Right: Sector Turnover Horizontal Bars) */}
      <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-2 w-full">
        <TopEquitiesSparklines onSelectStock={onSelectStock} />
        <SectorTurnoverRanking />
      </div>

      {/* 4. Row 3: 2-Column Grid (Left: Sector Advance/Decline Dual Bars | Right: Block & Foreign Trades) */}
      <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-2 w-full">
        <SectorAdvDecComparison />
        <BlockForeignTrades onSelectStock={onSelectStock} />
      </div>

      {/* 5. Row 4: 3-Column Grid (Left: PE Histogram | Center: Sector PE Ratio | Right: Latest News) */}
      <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-3 w-full">
        <ValuationPEHistogram />
        <SectorPETable />
        <LatestNewsFeed />
      </div>

      {/* 6. Row 5: 2-Column Technical Breakouts (52w High/Low + 200 EMA / RSI Scanner) */}
      <TechnicalBreakouts onSelectStock={onSelectStock} />

      {/* 7. Row 6: Interactive Market Value Treemap */}
      <MarketValueTreemap onSelectStock={onSelectStock} />

      {/* 8. Institutional Footer */}
      <div className="flex flex-wrap items-center justify-between rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 px-6 py-4 shadow-sm dark:shadow-xl backdrop-blur-xl text-xs font-mono text-[#52525B] dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#1B867F] dark:bg-[#00e699]" />
          <span>© 2026 TradeJoy Securities Ltd. All Rights Reserved.</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="tel:+8809612345678"
            className="flex items-center gap-1.5 text-[#52525B] dark:text-zinc-300 hover:text-[#1B867F] dark:hover:text-[#b7ff64] transition-colors"
          >
            <HugeiconsIcon icon={CallIcon} className="size-3.5 text-[#1B867F] dark:text-[#b7ff64]" />
            <span>Contact for Inquiries</span>
          </a>
        </div>
      </div>
    </div>
  )
}
