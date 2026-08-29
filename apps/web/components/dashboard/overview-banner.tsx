"use client"

import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowUpRight01Icon, HelpCircleIcon } from "@hugeicons/core-free-icons"

interface OverviewBannerProps {
  onAdvancedView?: () => void
}

export function OverviewBanner({ onAdvancedView }: OverviewBannerProps) {
  return (
    <div className="relative flex w-full flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818]/90 px-6 py-3.5 shadow-sm dark:shadow-xl backdrop-blur-xl">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute -left-12 -top-12 size-48 rounded-full bg-[#1B867F]/5 dark:bg-[#b7ff64]/5 blur-2xl" />

      <div className="flex items-center gap-3">
        <div className="flex size-7 items-center justify-center rounded-lg bg-black/5 dark:bg-white/5 text-[#52525B] dark:text-zinc-400">
          <HugeiconsIcon icon={HelpCircleIcon} className="size-4" />
        </div>
        <p className="text-sm font-medium text-black dark:text-zinc-200">
          Need an in-depth overview?
        </p>
      </div>

      <button
        type="button"
        onClick={onAdvancedView}
        className="flex items-center gap-1.5 rounded-full bg-[#1B867F] dark:bg-[#b7ff64] px-4 py-1.5 text-xs font-bold text-white dark:text-black transition-all hover:bg-[#156d67] dark:hover:bg-[#92e237] hover:scale-[1.03] active:scale-[0.98] shadow-sm dark:shadow-md cursor-pointer"
      >
        <span>Advanced View</span>
        <HugeiconsIcon icon={ArrowUpRight01Icon} className="size-3.5" strokeWidth={2.5} />
      </button>
    </div>
  )
}
