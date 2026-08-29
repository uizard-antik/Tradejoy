"use client"

import * as React from "react"
import Image from "next/image"
import { useLanguage } from "./language-context"
import { IndexTicker } from "./index-ticker"
import { StockSearchDialog } from "./stock-search-dialog"
import { ProfileSettingsDialog } from "./profile-settings-dialog"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
} from "@workspace/ui/components/avatar"
import { HugeiconsIcon } from "@hugeicons/react"
import { useTheme } from "next-themes"
import {
  Search01Icon,
  Notification02Icon,
  Sun01Icon,
  Moon02Icon,
} from "@hugeicons/core-free-icons"

import { StockQuote } from "./types"

interface TopbarProps {
  onSelectStock?: (stock: StockQuote) => void
}

export function Topbar({ onSelectStock }: TopbarProps = {}) {
  const { language, setLanguage, t } = useLanguage()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [profileOpen, setProfileOpen] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 w-full px-3.5 pt-3.5 transition-all">
        <div className="glass-topbar flex h-14 w-full items-center justify-between gap-2.5 rounded-2xl px-3 sm:px-4">
          {/* 1. Left: Full Company Logo */}
          <div className="flex items-center gap-4 shrink-0">
            <Image
              src="/logo.png"
              alt="TradeJoy"
              width={140}
              height={38}
              className="h-9 w-auto object-contain"
              priority
            />

            {/* 2. DSEX, DS30, DSES Auto-sliding Index Ticker */}
            <div className="hidden xl:flex items-center">
              <IndexTicker />
            </div>
          </div>

          {/* 3. Center/Spanning: Full-width Prominent Searchbar */}
          <div className="flex flex-1 min-w-0 items-center px-2 lg:px-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="group flex h-10 w-full items-center justify-between rounded-xl border border-white/15 bg-[#000c0c]/85 px-4 text-xs text-zinc-400 shadow-inner backdrop-blur-md transition-all hover:border-[#b7ff64]/50 hover:bg-[#000c0c] hover:text-white"
            >
              <div className="flex items-center gap-3 min-w-0">
                <HugeiconsIcon
                  icon={Search01Icon}
                  className="size-4.5 shrink-0 text-zinc-400 transition-colors group-hover:text-[#b7ff64]"
                  strokeWidth={2}
                />
                <span className="truncate font-sans text-xs text-zinc-400 group-hover:text-zinc-200">
                  {t.searchPlaceholder}
                </span>
              </div>
              <kbd className="hidden sm:inline-flex shrink-0 items-center rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-400 group-hover:border-[#b7ff64]/30 group-hover:text-[#b7ff64]">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* 4. Right Controls Group: Index Ticker (for medium screens), Theme Toggle, Lang Switch, Notifications, User Profile */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Ticker for laptops/tablets if space allows */}
            <div className="hidden md:flex xl:hidden items-center">
              <IndexTicker />
            </div>

            {/* Light / Dark Mode Toggle Switch */}
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-[#000c0c]/80 text-zinc-300 transition-all hover:border-white/20 hover:text-white cursor-pointer"
              title={mounted && resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {mounted ? (
                <HugeiconsIcon
                  icon={resolvedTheme === "dark" ? Sun01Icon : Moon02Icon}
                  className="size-4.5 text-[#b7ff64]"
                />
              ) : (
                <div className="size-4.5" />
              )}
            </button>

            {/* Bangla / English Language Toggle Switch */}
            <div className="flex items-center rounded-xl border border-white/10 bg-[#000c0c]/80 p-0.5 shadow-inner">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold tracking-wide transition-all ${
                  language === "en"
                    ? "bg-[#163a38] text-[#b7ff64] shadow-sm ring-1 ring-[#b7ff64]/40 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
                title="English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("bn")}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold tracking-wide transition-all ${
                  language === "bn"
                    ? "bg-[#163a38] text-[#b7ff64] shadow-sm ring-1 ring-[#b7ff64]/40 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
                title="বাংলা"
              >
                বাং
              </button>
            </div>

            {/* Notification Icon Button */}
            <button
              type="button"
              className="relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-[#000c0c]/80 text-zinc-300 transition-all hover:border-white/20 hover:text-white cursor-pointer"
              title="Notifications"
            >
              <HugeiconsIcon icon={Notification02Icon} className="size-4.5" />
              <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-[#b7ff64] ring-2 ring-[#000c0c]" />
            </button>

            {/* 5. User Profile Picture Button */}
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="group relative flex size-10 items-center justify-center rounded-xl border border-white/10 bg-[#000c0c]/80 transition-all hover:border-[#b7ff64]/50 hover:scale-105 active:scale-95 cursor-pointer"
              title="Profile & Settings"
            >
              <Avatar size="sm" className="size-8 rounded-lg border border-[#b7ff64]/40">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" />
                <AvatarFallback className="bg-[#163a38] text-xs font-bold text-[#b7ff64]">
                  SA
                </AvatarFallback>
                <AvatarBadge className="bg-[#b7ff64]" />
              </Avatar>
            </button>
          </div>
        </div>
      </header>

      {/* Stock Search Command Dialog */}
      <StockSearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onSelectStock={onSelectStock}
      />

      {/* Profile & Settings Dialog */}
      <ProfileSettingsDialog
        open={profileOpen}
        onOpenChange={setProfileOpen}
      />
    </>
  )
}
