"use client"

import * as React from "react"
import { LanguageProvider, useLanguage } from "@/components/navigation/language-context"
import { Topbar } from "@/components/navigation/topbar"
import { DockNavigation } from "@/components/navigation/dock-navigation"
import { AccountMode, NavMenuId } from "@/components/navigation/types"

// Dashboard Components
import { CompanyTickerMarquee } from "@/components/dashboard/company-ticker-marquee"
import { OverviewBanner } from "@/components/dashboard/overview-banner"
import { IndexTrendCard } from "@/components/dashboard/index-trend-card"
import { MarketSentimentGauge } from "@/components/dashboard/market-sentiment-gauge"
import { MarketSectorOverview } from "@/components/dashboard/market-sector-overview"
import { TopSharesTable } from "@/components/dashboard/top-shares-table"
import { MarketValueTreemap } from "@/components/dashboard/market-value-treemap"
import { LatestNewsFeed } from "@/components/dashboard/latest-news-feed"

// Advanced View Master Component
import { AdvancedDashboardView } from "@/components/dashboard/advanced-view/advanced-dashboard-view"

type DashboardViewMode = "standard" | "advanced"

function DashboardContent() {
  const { t, language } = useLanguage()
  const [activeMenu, setActiveMenu] = React.useState<NavMenuId>("dashboard")
  const [accountMode, setAccountMode] = React.useState<AccountMode>("live")
  const [selectedStock, setSelectedStock] = React.useState<string>("GP")
  const [viewMode, setViewMode] = React.useState<DashboardViewMode>("advanced")

  return (
    <div className="relative min-h-screen bg-[var(--canvas-void)] text-[var(--text-primary)] transition-colors duration-200">
      {/* Background Grid Pattern & Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-40 dark:opacity-100 bg-[radial-gradient(circle_at_20%_20%,rgba(21,128,61,0.06)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(22,58,56,0.12)_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(183,255,100,0.05)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(22,58,56,0.2)_0%,transparent_60%)]" />

      {/* Topbar Navigation (Hovering Glassmorphism) */}
      <Topbar
        onSelectStock={(stock) => {
          setSelectedStock(stock.ticker)
        }}
      />

      {/* Vertical Hovering Dock Navigation (Left Edge) */}
      <DockNavigation
        activeMenu={activeMenu}
        onSelectMenu={(menu) => {
          setActiveMenu(menu)
          if (menu === "advance-chart") {
            setViewMode("advanced")
          }
        }}
        accountMode={accountMode}
        onToggleAccountMode={setAccountMode}
        onStartTrading={() => setViewMode("advanced")}
        onCreateBO={() => alert("Redirecting to online CDBL BO Account onboarding...")}
      />

      {/* Main Workspace / Dashboard Content Area - Full Width with equal 14px (3.5) top and side margins */}
      <main className="relative z-10 w-full pl-[104px] pr-3.5 pt-3.5 pb-16 transition-all">
        <div className="flex flex-col gap-[15px] w-full">
          {/* Top Company Ticker Marquee */}
          <CompanyTickerMarquee onSelectStock={(ticker) => setSelectedStock(ticker)} />

          {/* Conditional View: Advanced Institutional View vs Standard Trading View */}
          {viewMode === "advanced" ? (
            <AdvancedDashboardView
              onSwitchToStandard={() => setViewMode("standard")}
              onSelectStock={(ticker) => setSelectedStock(ticker)}
            />
          ) : (
            <>
              {/* 1. Quick Overview Banner */}
              <OverviewBanner onAdvancedView={() => setViewMode("advanced")} />

              {/* 2. Top Main Grid: 75% Left (Index Value) | 25% Right (Market Sentiment + Merged Market/Sector Overview) */}
              <div className="grid grid-cols-1 gap-[15px] lg:grid-cols-12 w-full items-stretch">
                {/* Left 75% Column */}
                <div className="lg:col-span-9 xl:col-span-9 flex flex-col w-full h-full">
                  <IndexTrendCard />
                </div>

                {/* Right 25% Column */}
                <div className="lg:col-span-3 xl:col-span-3 flex flex-col gap-[15px] w-full h-full justify-between">
                  <div className="flex-1">
                    <MarketSentimentGauge score={68} />
                  </div>
                  <div className="flex-1">
                    <MarketSectorOverview gainers={214} unchanged={68} losers={102} />
                  </div>
                </div>
              </div>

              {/* 3. Top 10 Shares Table */}
              <TopSharesTable onSelectStock={(ticker) => setSelectedStock(ticker)} />

              {/* 4. Interactive Market Value Treemap Heatmap */}
              <MarketValueTreemap onSelectStock={(ticker) => setSelectedStock(ticker)} />

              {/* 5. Latest News & Corporate Disclosures */}
              <LatestNewsFeed />
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default function Page() {
  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  )
}
