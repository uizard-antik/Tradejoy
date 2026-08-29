"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { HelpCircleIcon, Megaphone01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons"
import { Tooltip, TooltipTrigger, TooltipContent } from "@workspace/ui/components/tooltip"

interface NewsItem {
  id: string
  headline: string
  source: string
  time: string
  summary: string
  tag: string
  tagColor: string
}

const NEWS_DATA: NewsItem[] = [
  {
    id: "news-1",
    headline: "BRAC Bank PLC reports 24.5% Net Profit Growth in Q2 Audited Earnings",
    source: "DSE Corporate Disclosure",
    time: "Aug 29, 2026 • 02:15 PM",
    summary:
      "As of market close, BRAC Bank reported consolidated EPS of ৳ 1.82 for Q2 vs ৳ 1.46 in previous period, driven by strong SME portfolio expansion and robust non-funded fee income.",
    tag: "Earnings",
    tagColor: "bg-[#b7ff64]/10 text-[#b7ff64] border-[#b7ff64]/30",
  },
  {
    id: "news-2",
    headline: "Square Pharmaceuticals Board Approves 110% Cash Dividend for FY 2025-26",
    source: "BSEC Regulatory Filing",
    time: "Aug 29, 2026 • 01:40 PM",
    summary:
      "The Board of Directors of Square Pharmaceuticals PLC has recommended 110% cash dividend. Record date for entitlement has been set for September 24, 2026.",
    tag: "Dividend",
    tagColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    id: "news-3",
    headline: "Grameenphone Ltd. announces Commercial Rollout of 5.5G Enterprise Network",
    source: "Market Tech News",
    time: "Aug 29, 2026 • 11:30 AM",
    summary:
      "Following telecom regulatory clearances, GP successfully deployed nationwide 5.5G high-throughput data nodes for top industrial manufacturing zones in Gazipur and Chattogram.",
    tag: "Corporate",
    tagColor: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  },
  {
    id: "news-4",
    headline: "BSEC relaxes Margin Loan Limits to 1:1 for Top Tier Category 'A' Equities",
    source: "BSEC Circular No. 412",
    time: "Aug 29, 2026 • 09:45 AM",
    summary:
      "The Bangladesh Securities and Exchange Commission has updated margin lending exposure guidelines for brokerage houses to enhance overall market liquidity and investor participation.",
    tag: "Policy",
    tagColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  },
]

export function LatestNewsFeed() {
  return (
    <div className="flex w-full flex-col rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 p-5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <HugeiconsIcon icon={Megaphone01Icon} className="size-4 text-[#1B867F] dark:text-[#b7ff64]" />
          <h3 className="text-base font-bold text-black dark:text-white">Latest News</h3>
          <Tooltip>
            <TooltipTrigger className="text-[#A1A1AA] dark:text-zinc-500 hover:text-black dark:hover:text-zinc-300">
              <HugeiconsIcon icon={HelpCircleIcon} className="size-4" />
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={6}>
              Official DSE corporate action filings, financial disclosures, and regulatory notifications
            </TooltipContent>
          </Tooltip>
        </div>

        <span className="font-mono text-xs text-[#52525B] dark:text-zinc-400">Live DSE Disclosures</span>
      </div>

      {/* News List */}
      <div className="mt-3 divide-y divide-black/5 dark:divide-white/5">
        {NEWS_DATA.map((news) => (
          <div
            key={news.id}
            className="group flex flex-col gap-1.5 py-3.5 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02] -mx-2 px-2 rounded-xl cursor-pointer"
          >
            {/* Top Row: Headline and Timestamp */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${
                    news.tag === "Earnings"
                      ? "bg-[#1B867F]/10 dark:bg-[#b7ff64]/10 text-[#1B867F] dark:text-[#b7ff64] border-[#1B867F]/30 dark:border-[#b7ff64]/30"
                      : news.tagColor
                  }`}
                >
                  {news.tag}
                </span>
                <h4 className="text-sm font-bold text-black dark:text-white group-hover:text-[#1B867F] dark:group-hover:text-[#b7ff64] transition-colors">
                  {news.headline}
                </h4>
              </div>

              <span className="font-mono text-[11px] text-[#A1A1AA] dark:text-zinc-400">{news.time}</span>
            </div>

            {/* Subtitle / Excerpt */}
            <p className="text-xs text-[#52525B] dark:text-zinc-400 leading-relaxed line-clamp-2">
              {news.summary}
            </p>

            <div className="flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA] dark:text-zinc-500">
              <span>Source: {news.source}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
