"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { useLanguage } from "./language-context"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Switch } from "@workspace/ui/components/switch"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  UserCircleIcon,
  CheckmarkCircle02Icon,
  Logout03Icon,
  Copy01Icon,
  Settings02Icon,
  Shield02Icon,
  BankIcon,
  CreditCardIcon,
  File01Icon,
  Tick02Icon,
  Sun01Icon,
  Moon02Icon,
  ComputerIcon,
} from "@hugeicons/core-free-icons"

interface ProfileSettingsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type SettingsTab = "account" | "security" | "preferences"

export function ProfileSettingsDialog({
  open,
  onOpenChange,
}: ProfileSettingsDialogProps) {
  const { t, language, setLanguage } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState<SettingsTab>("account")
  const [copied, setCopied] = React.useState(false)
  const [twoFactor, setTwoFactor] = React.useState(true)
  const [orderPrompt, setOrderPrompt] = React.useState(true)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const boNumber = "1203000054238910"

  const handleCopy = () => {
    navigator.clipboard?.writeText(boNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-full max-w-lg border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d1818] p-6 shadow-2xl backdrop-blur-2xl rounded-2xl sm:max-w-lg text-foreground">
        {/* Header: User Profile Summary */}
        <DialogHeader className="p-0 border-b border-black/10 dark:border-white/10 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar size="lg" className="border-2 border-[#15803d]/40 dark:border-[#b7ff64]/40">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" />
                <AvatarFallback className="bg-[#e6f2f0] dark:bg-[#163a38] text-sm font-bold text-[#15803d] dark:text-[#b7ff64]">
                  SA
                </AvatarFallback>
                <AvatarBadge className="bg-[#15803d] dark:bg-[#b7ff64] text-white dark:text-black" />
              </Avatar>

              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <DialogTitle className="text-base font-bold text-foreground">
                    Saad Arnob
                  </DialogTitle>
                  <span className="flex items-center gap-1 rounded-full bg-[#e6f2f0] dark:bg-[#b7ff64]/10 px-2 py-0.5 text-[10px] font-semibold text-[#15803d] dark:text-[#b7ff64] ring-1 ring-[#15803d]/30 dark:ring-[#b7ff64]/30">
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-3"
                    />
                    {t.verified}
                  </span>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Investor ID: <span className="font-mono text-foreground font-semibold">INV-849201</span>
                </p>
              </div>
            </div>

            <Badge variant="outline" className="border-[#15803d]/30 dark:border-[#b7ff64]/30 bg-[#e6f2f0] dark:bg-[#163a38]/40 text-[#15803d] dark:text-[#b7ff64] font-semibold">
              Premium Trader
            </Badge>
          </div>
        </DialogHeader>

        {/* BO Account Highlight Box */}
        <div className="mt-4 rounded-xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-[#000c0c]/80 p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500 dark:text-zinc-400">{t.boAccount} (CDBL)</span>
            <span className="font-semibold text-[#15803d] dark:text-[#b7ff64]">City Brokerage Ltd. (023)</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="font-mono text-sm font-bold tracking-wider text-foreground">
              {boNumber}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 rounded-md bg-black/5 dark:bg-white/5 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 transition-colors hover:bg-black/10 dark:hover:bg-white/10 hover:text-foreground cursor-pointer"
            >
              <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} className={`size-3.5 ${copied ? "text-[#15803d] dark:text-[#b7ff64]" : ""}`} />
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Pill Header */}
        <div className="mt-4 flex w-full items-center rounded-xl bg-black/5 dark:bg-[#000c0c]/80 p-1 border border-black/5 dark:border-white/5">
          <button
            type="button"
            onClick={() => setActiveTab("account")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "account"
                ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] border border-[#15803d]/30 dark:border-[#b7ff64]/30 shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            }`}
          >
            <HugeiconsIcon icon={UserCircleIcon} className="size-3.5" />
            <span>Account</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "security"
                ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] border border-[#15803d]/30 dark:border-[#b7ff64]/30 shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            }`}
          >
            <HugeiconsIcon icon={Shield02Icon} className="size-3.5" />
            <span>Security</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preferences")}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "preferences"
                ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] border border-[#15803d]/30 dark:border-[#b7ff64]/30 shadow-sm"
                : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
            }`}
          >
            <HugeiconsIcon icon={Settings02Icon} className="size-3.5" />
            <span>Preferences</span>
          </button>
        </div>

        {/* Tab 1: Account Content */}
        {activeTab === "account" && (
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-[11px] mb-1">
                <HugeiconsIcon icon={CreditCardIcon} className="size-3.5" />
                <span>Trading Limit</span>
              </div>
              <p className="font-mono text-sm font-bold text-foreground">৳ 50,00,000</p>
            </div>

            <div className="rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-[11px] mb-1">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} className="size-3.5" />
                <span>Margin Ratio</span>
              </div>
              <p className="font-mono text-sm font-bold text-[#15803d] dark:text-[#b7ff64]">1 : 0.5 (Standard)</p>
            </div>

            <div className="rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-[11px] mb-1">
                <HugeiconsIcon icon={BankIcon} className="size-3.5" />
                <span>Linked Bank</span>
              </div>
              <p className="font-semibold text-foreground truncate" title="BRAC Bank PLC (Gulshan)">
                BRAC Bank PLC
              </p>
            </div>

            <div className="rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3 flex flex-col justify-between">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 text-[11px] mb-1">
                <HugeiconsIcon icon={File01Icon} className="size-3.5" />
                <span>Tax Identification</span>
              </div>
              <p className="font-mono text-foreground text-[11px]">eTIN: 8174-****-9120</p>
            </div>
          </div>
        )}

        {/* Tab 2: Security Content */}
        {activeTab === "security" && (
          <div className="mt-3.5 space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3.5">
              <div>
                <p className="font-semibold text-foreground">Two-Factor Authentication (2FA)</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Require OTP code for trade execution</p>
              </div>
              <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3.5">
              <div>
                <p className="font-semibold text-foreground">Order Confirmation Prompt</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Show modal review before sending DSE order</p>
              </div>
              <Switch checked={orderPrompt} onCheckedChange={setOrderPrompt} />
            </div>
          </div>
        )}

        {/* Tab 3: Preferences Content */}
        {activeTab === "preferences" && (
          <div className="mt-3.5 space-y-2.5 text-xs">
            {/* Theme Preference Switcher */}
            <div className="flex items-center justify-between rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3.5">
              <div>
                <p className="font-semibold text-foreground">Theme Mode</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Choose light, dark, or system mode</p>
              </div>
              {mounted && (
                <div className="flex items-center rounded-lg bg-black/5 dark:bg-white/5 p-1 border border-black/10 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setTheme("light")}
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      theme === "light"
                        ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] shadow-sm font-bold"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                    }`}
                  >
                    <HugeiconsIcon icon={Sun01Icon} className="size-3.5" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("dark")}
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      theme === "dark"
                        ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] shadow-sm font-bold"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                    }`}
                  >
                    <HugeiconsIcon icon={Moon02Icon} className="size-3.5" />
                    <span>Dark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheme("system")}
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold transition-all cursor-pointer ${
                      theme === "system"
                        ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] shadow-sm font-bold"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                    }`}
                  >
                    <HugeiconsIcon icon={ComputerIcon} className="size-3.5" />
                    <span>System</span>
                  </button>
                </div>
              )}
            </div>

            {/* Display Language */}
            <div className="flex items-center justify-between rounded-xl border border-black/5 dark:border-white/5 bg-black/5 dark:bg-[#000c0c]/60 p-3.5">
              <div>
                <p className="font-semibold text-foreground">Display Language</p>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Switch platform default language</p>
              </div>
              <div className="flex items-center rounded-lg bg-black/5 dark:bg-white/5 p-1 border border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                    language === "en"
                      ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] shadow-sm font-bold"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("bn")}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                    language === "bn"
                      ? "bg-[#e6f2f0] dark:bg-[#163a38] text-[#15803d] dark:text-[#b7ff64] shadow-sm font-bold"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-5 flex items-center justify-between border-t border-black/10 dark:border-white/10 pt-4">
          <Button
            variant="destructive"
            size="sm"
            className="h-8 gap-1.5 text-xs bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 hover:bg-red-500/20"
            onClick={() => onOpenChange(false)}
          >
            <HugeiconsIcon icon={Logout03Icon} className="size-3.5" />
            {t.logout}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            className="h-8 text-xs font-medium bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-foreground"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
