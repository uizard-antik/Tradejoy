"use client"

import * as React from "react"
import { AccountMode, NavMenuId } from "./types"
import { useLanguage } from "./language-context"
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@workspace/ui/components/tooltip"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@workspace/ui/components/dropdown-menu"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  DashboardSquare02Icon,
  Analytics02Icon,
  ChartCandlestickIcon,
  SlidersHorizontalIcon,
  Bookmark02Icon,
  Wallet02Icon,
  DocumentCodeIcon,
  MoreHorizontalIcon,
  Settings01Icon,
  Megaphone01Icon,
  FlashIcon,
  Note01Icon,
  Key01Icon,
  HelpCircleIcon,
  Calculator01Icon,
  FileExportIcon,
} from "@hugeicons/core-free-icons"

interface DockNavigationProps {
  activeMenu: NavMenuId
  onSelectMenu: (id: NavMenuId) => void
  accountMode: AccountMode
  onToggleAccountMode: (mode: AccountMode) => void
  onStartTrading?: () => void
  onCreateBO?: () => void
  onOpenSettings?: () => void
}

export function DockNavigation({
  activeMenu,
  onSelectMenu,
  accountMode,
  onToggleAccountMode,
  onStartTrading,
  onCreateBO,
  onOpenSettings,
}: DockNavigationProps) {
  const { t } = useLanguage()

  const navItems: Array<{
    id: NavMenuId
    label: string
    icon: any
    badge?: string
  }> = [
    {
      id: "dashboard",
      label: t.dashboard,
      icon: DashboardSquare02Icon,
    },
    {
      id: "company-details",
      label: t.companyDetails,
      icon: Analytics02Icon,
    },
    {
      id: "advance-chart",
      label: t.advanceChart,
      icon: ChartCandlestickIcon,
    },
    {
      id: "market-research",
      label: t.screener,
      icon: SlidersHorizontalIcon,
      badge: "AI",
    },
    {
      id: "watchlist",
      label: t.watchlist,
      icon: Bookmark02Icon,
    },
    {
      id: "wallet",
      label: t.wallet,
      icon: Wallet02Icon,
    },
    {
      id: "reports",
      label: t.reports,
      icon: DocumentCodeIcon,
    },
  ]

  return (
    <TooltipProvider delay={100}>
      <aside className="fixed top-[92px] left-3.5 bottom-3.5 z-30 flex flex-col justify-between w-[76px] glass-dock rounded-2xl p-1 py-2.5 shadow-2xl transition-all select-none overflow-y-auto no-scrollbar">
        {/* Core Navigation Items (Stacked Vertical: Icon with label underneath) */}
        <div className="flex flex-col items-center gap-1 w-full">
          {/* Shadcn UI Tooltip with Icon Mode Toggle at Top */}
          <div className="w-full px-0.5 mb-1.5">
            <Tooltip>
              <TooltipTrigger
                onClick={() => onToggleAccountMode(accountMode === "live" ? "paper" : "live")}
                className="group relative flex h-7 w-full items-center justify-between rounded-xl border border-white/15 bg-[#000c0c]/90 p-0.5 shadow-inner transition-all hover:border-white/30 outline-none cursor-pointer"
              >
                {/* Sliding Active Indicator Tile */}
                <div
                  className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-lg transition-all duration-300 ease-out ${
                    accountMode === "live"
                      ? "left-0.5 bg-[#163a38] ring-1 ring-[#b7ff64]/50 shadow-[0_0_10px_rgba(183,255,100,0.3)]"
                      : "left-[calc(50%+1px)] bg-amber-950/80 ring-1 ring-amber-400/50 shadow-[0_0_10px_rgba(251,191,36,0.3)]"
                  }`}
                />

                {/* LIVE Icon (Flash / Real DMA) */}
                <div
                  className={`relative z-10 flex flex-1 items-center justify-center py-1 transition-colors duration-200 ${
                    accountMode === "live"
                      ? "text-[#b7ff64]"
                      : "text-zinc-500 group-hover:text-zinc-400"
                  }`}
                >
                  <HugeiconsIcon icon={FlashIcon} className="size-3.5" strokeWidth={2.2} />
                </div>

                {/* PAPER Icon (Note / Simulated Trading) */}
                <div
                  className={`relative z-10 flex flex-1 items-center justify-center py-1 transition-colors duration-200 ${
                    accountMode === "paper"
                      ? "text-amber-300"
                      : "text-zinc-500 group-hover:text-zinc-400"
                  }`}
                >
                  <HugeiconsIcon icon={Note01Icon} className="size-3.5" strokeWidth={2.2} />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={8}>
                {accountMode === "live"
                  ? "Live DMA Account (Click for Paper)"
                  : "Paper Simulation (Click for Live)"}
              </TooltipContent>
            </Tooltip>
          </div>

          <nav className="flex flex-col items-center gap-1 w-full">
            {navItems.map((item) => {
              const isActive = activeMenu === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMenu(item.id)}
                  className="group relative flex flex-col items-center justify-center w-full py-0.5 px-0.5 rounded-xl transition-all duration-200 outline-none cursor-pointer"
                >
                  {/* Icon Tile Box */}
                  <div
                    className={`relative flex items-center justify-center size-9 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-[#163a38]/90 text-[#b7ff64] border border-[#b7ff64]/30 shadow-[0_0_12px_rgba(183,255,100,0.2)] ring-1 ring-[#b7ff64]/20"
                        : "text-zinc-400 group-hover:text-zinc-100 group-hover:bg-white/5"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      className="size-4.5 transition-transform duration-200 group-hover:scale-105"
                      strokeWidth={isActive ? 2.2 : 1.75}
                    />

                    {/* Small Badge / Dot on icon */}
                    {item.badge && (
                      <span className="absolute -top-0.5 -right-0.5 px-1 py-0.2 font-mono text-[8px] font-bold rounded-full bg-[#b7ff64] text-black ring-1 ring-black">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Menu Label Underneath Icon */}
                  <span
                    className={`mt-0.5 text-[9.5px] leading-tight text-center tracking-tight font-medium max-w-full break-words px-0.5 transition-colors ${
                      isActive
                        ? "text-white font-bold"
                        : "text-zinc-400 group-hover:text-zinc-200"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              )
            })}

            {/* More Options Menu Item */}
            <DropdownMenu>
              <DropdownMenuTrigger
                className="group relative flex flex-col items-center justify-center w-full py-0.5 px-0.5 rounded-xl transition-all duration-200 outline-none cursor-pointer"
              >
                <div
                  className={`relative flex items-center justify-center size-9 rounded-xl transition-all duration-200 ${
                    activeMenu === "more"
                      ? "bg-[#163a38]/90 text-[#b7ff64] border border-[#b7ff64]/30 shadow-[0_0_12px_rgba(183,255,100,0.2)] ring-1 ring-[#b7ff64]/20"
                      : "text-zinc-400 group-hover:text-zinc-100 group-hover:bg-white/5"
                  }`}
                >
                  <HugeiconsIcon
                    icon={MoreHorizontalIcon}
                    className="size-4.5 transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span
                  className={`mt-0.5 text-[9.5px] leading-tight text-center tracking-tight font-medium max-w-full break-words px-0.5 transition-colors ${
                    activeMenu === "more"
                      ? "text-white font-bold"
                      : "text-zinc-400 group-hover:text-zinc-200"
                  }`}
                >
                  {t.more}
                </span>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                side="right"
                align="end"
                className="w-48 border-white/10 bg-[#0d1818]/95 p-1 shadow-2xl backdrop-blur-xl rounded-xl"
              >
                <DropdownMenuItem
                  onClick={() => onSelectMenu("more")}
                  className="cursor-pointer text-xs text-zinc-300 hover:bg-[#163a38] hover:text-[#b7ff64] rounded-lg"
                >
                  <HugeiconsIcon icon={Calculator01Icon} className="mr-2 size-4" />
                  Margin & Brokerage Calc
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => onSelectMenu("more")}
                  className="cursor-pointer text-xs text-zinc-300 hover:bg-[#163a38] hover:text-[#b7ff64] rounded-lg"
                >
                  <HugeiconsIcon icon={FileExportIcon} className="mr-2 size-4" />
                  Trade Confirmations
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => onSelectMenu("more")}
                  className="cursor-pointer text-xs text-zinc-300 hover:bg-[#163a38] hover:text-[#b7ff64] rounded-lg"
                >
                  <HugeiconsIcon icon={Key01Icon} className="mr-2 size-4" />
                  Developer & Algo API
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-white/10" />

                <DropdownMenuItem
                  onClick={() => onSelectMenu("more")}
                  className="cursor-pointer text-xs text-zinc-300 hover:bg-[#163a38] hover:text-[#b7ff64] rounded-lg"
                >
                  <HugeiconsIcon icon={HelpCircleIcon} className="mr-2 size-4" />
                  Help Center & DSE Guide
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        {/* Bottom Section: Divider, Settings, and Updates */}
        <div className="flex flex-col items-center gap-1.5 w-full pt-2">
          {/* Subtle Horizontal Divider Line */}
          <div className="h-px w-9/12 bg-white/10 my-0.5" />

          {/* Settings Navigation Item */}
          <button
            type="button"
            onClick={onOpenSettings}
            className="group relative flex flex-col items-center justify-center w-full py-0.5 px-0.5 rounded-xl transition-all duration-200 outline-none cursor-pointer"
          >
            <div className="relative flex items-center justify-center size-9 rounded-xl text-zinc-400 transition-all duration-200 group-hover:text-zinc-100 group-hover:bg-white/5">
              <HugeiconsIcon
                icon={Settings01Icon}
                className="size-4.5 transition-transform duration-200 group-hover:rotate-45"
                strokeWidth={1.75}
              />
            </div>
            <span className="mt-0.5 text-[9.5px] leading-tight text-center tracking-tight font-medium text-zinc-400 group-hover:text-zinc-200 max-w-full break-words px-0.5">
              {t.settings}
            </span>
          </button>

          {/* Updates / Notifications Item with Shadcn Tooltip */}
          <Tooltip>
            <TooltipTrigger
              className="group relative flex flex-col items-center justify-center w-full py-0.5 px-0.5 rounded-xl transition-all duration-200 outline-none cursor-pointer"
            >
              <div className="relative flex items-center justify-center size-9 rounded-xl text-zinc-400 transition-all duration-200 group-hover:text-zinc-100 group-hover:bg-white/5">
                <HugeiconsIcon
                  icon={Megaphone01Icon}
                  className="size-4.5 transition-transform duration-200 group-hover:scale-105"
                  strokeWidth={1.75}
                />
                {/* Active Notification Indicator Dot */}
                <span className="absolute top-1 right-1.5 size-2 rounded-full bg-[#b7ff64] shadow-[0_0_8px_#b7ff64]" />
              </div>
              <span className="mt-0.5 text-[9.5px] leading-tight text-center tracking-tight font-medium text-zinc-400 group-hover:text-zinc-200 max-w-full break-words px-0.5">
                {t.updates}
              </span>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={8}>
              DSE Realtime V2.4 Active
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}
