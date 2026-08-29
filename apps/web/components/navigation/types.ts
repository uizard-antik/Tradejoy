export type AccountMode = "live" | "paper"

export type NavMenuId =
  | "dashboard"
  | "company-details"
  | "market-research"
  | "advance-chart"
  | "watchlist"
  | "wallet"
  | "reports"
  | "more"

export type MarketIndexId = "DSEX" | "DS30" | "DSES"

export type Language = "en" | "bn"

export interface MarketIndexData {
  id: MarketIndexId
  name: string
  nameBn: string
  value: number
  change: number
  percentChange: number
  volume: string
  trades: string
  status: "up" | "down" | "neutral"
}

export interface StockQuote {
  ticker: string
  companyName: string
  sector: string
  ltp: number
  change: number
  percentChange: number
  volume: string
  high: number
  low: number
  ycp: number
}
