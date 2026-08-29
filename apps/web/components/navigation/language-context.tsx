"use client"

import * as React from "react"
import { Language } from "./types"

interface Translations {
  // Navigation
  startTrading: string
  createMyBo: string
  liveMode: string
  paperMode: string
  dashboard: string
  companyDetails: string
  marketResearch: string
  advanceChart: string
  watchlist: string
  wallet: string
  reports: string
  more: string
  moreOptions: string
  settings: string
  updates: string
  screener: string

  // Topbar & Modals
  searchPlaceholder: string
  searchStocks: string
  marketOpen: string
  marketClosed: string
  profileSettings: string
  investorProfile: string
  boAccount: string
  kycStatus: string
  verified: string
  theme: string
  security: string
  notifications: string
  logout: string
  viewPortfolio: string
  totalBalance: string
  unrealizedPnL: string
  todaysGain: string
}

const translations: Record<Language, Translations> = {
  en: {
    startTrading: "Start Trading",
    createMyBo: "Create My BO",
    liveMode: "Live",
    paperMode: "Paper",
    dashboard: "Dashboard",
    companyDetails: "Company Details",
    marketResearch: "Market Research",
    advanceChart: "Advance Chart",
    watchlist: "Watchlist",
    wallet: "Wallet",
    reports: "Reports",
    more: "More",
    moreOptions: "More Options",
    settings: "Settings",
    updates: "Updates",
    screener: "Screener",
    searchPlaceholder: "Search stocks, symbols, sectors...",
    searchStocks: "Quick Search",
    marketOpen: "Market Open",
    marketClosed: "Market Closed",
    profileSettings: "Profile & Settings",
    investorProfile: "Investor Profile",
    boAccount: "BO Account",
    kycStatus: "KYC Status",
    verified: "Verified",
    theme: "Appearance",
    security: "Security & 2FA",
    notifications: "Alerts & Notifications",
    logout: "Log Out",
    viewPortfolio: "View Portfolio",
    totalBalance: "Total Portfolio Value",
    unrealizedPnL: "Unrealized P&L",
    todaysGain: "Today's Gain",
  },
  bn: {
    startTrading: "ট্রেডিং শুরু করুন",
    createMyBo: "বিও অ্যাকাউন্ট খুলুন",
    liveMode: "লাইভ",
    paperMode: "পেপার",
    dashboard: "ড্যাশবোর্ড",
    companyDetails: "কোম্পানি বিবরণ",
    marketResearch: "মার্কেট রিসার্চ",
    advanceChart: "অ্যাডভান্স চার্ট",
    watchlist: "ওয়াচলিস্ট",
    wallet: "ওয়ালেট",
    reports: "রিপোর্টস",
    more: "অন্যান্য",
    moreOptions: "অতিরিক্ত অপশন",
    settings: "সেটিংস",
    updates: "আপডেটস",
    screener: "স্ক্রিনার",
    searchPlaceholder: "কোম্পানি বা শেয়ার খুঁজুন...",
    searchStocks: "দ্রুত সার্চ",
    marketOpen: "মার্কেট খোলা",
    marketClosed: "মার্কেট বন্ধ",
    profileSettings: "প্রোফাইল ও সেটিংস",
    investorProfile: "বিনিয়োগকারী প্রোফাইল",
    boAccount: "বিও অ্যাকাউন্ট",
    kycStatus: "কেওয়াইসি স্ট্যাটাস",
    verified: "যাচাইকৃত",
    theme: "অ্যাপিয়ারেন্স",
    security: "নিরাপত্তা ও ২এফএ",
    notifications: "বিজ্ঞপ্তি",
    logout: "লগ আউট",
    viewPortfolio: "পোর্টফোলিও দেখুন",
    totalBalance: "মোট পোর্টফোলিও মূল্য",
    unrealizedPnL: "লাভ / ক্ষতি (P&L)",
    todaysGain: "আজকের লাভ",
  },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const LanguageContext = React.createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  t: translations.en,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>("en")

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return React.useContext(LanguageContext)
}
