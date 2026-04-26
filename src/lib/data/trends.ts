import { TrendItem, EcoTrend, DayTrend } from "@/lib/types";

export const trendingTopics: TrendItem[] = [
  { tag: "#SeedRound2024", shareCount: "1.2K" },
  { tag: "#AIStartups", shareCount: "980" },
  { tag: "#FintechTürkiye", shareCount: "756" },
  { tag: "#BridgeNetwork", shareCount: "543" },
  { tag: "#GirişimciSummit", shareCount: "421" },
];

export const ecoTrends: EcoTrend[] = [
  {
    category: "TRENDING",
    title: "#GenerativeAI Yatırımları",
    engagement: "1.2K Paylaşım",
  },
  {
    category: "STARTUP NEWS",
    title: "Yeni Fintech Regülasyonları",
    engagement: "856 Paylaşım",
  },
  {
    category: "OPPORTUNITIES",
    title: "Seed Round Başvuruları",
    engagement: "42 Active Calls",
  },
];

export const dayTrends: DayTrend[] = [
  {
    category: "TEKNOLOJİ",
    title: "Yapay Zeka ve Gelecek",
    engagement: "452 kişi tartışıyor",
  },
  {
    category: "FİNANS",
    title: "Dijital Bankacılık Devrimi",
    engagement: "218 kişi tartışıyor",
  },
];
