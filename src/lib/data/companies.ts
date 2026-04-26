import { Company } from "@/lib/types";

export const companies: Company[] = [
  {
    id: "c1",
    name: "NeuralLinker",
    description: "AI tabanlı iş eşleştirme ve yetenek yönetimi platformu.",
    logoIcon: "N",
    logoBg: "bg-bridge-dark",
    tags: [
      { label: "AI & SAAS", variant: "orange" },
      { label: "SERIE A", variant: "purple" },
    ],
    upvotes: 142,
  },
  {
    id: "c2",
    name: "GreenNode",
    description: "Sürdürülebilir enerji yönetimi ve karbon ayak izi takibi.",
    logoIcon: "G",
    logoBg: "bg-emerald-900",
    tags: [
      { label: "CLEANTECH", variant: "teal" },
      { label: "SEED", variant: "blue" },
    ],
    upvotes: 98,
  },
  {
    id: "c3",
    name: "FinBridge",
    description: "KOBİ'ler için sınır ötesi ödeme ve finansman çözümleri.",
    logoIcon: "F",
    logoBg: "bg-bridge-dark",
    tags: [
      { label: "FINTECH", variant: "orange" },
      { label: "EARLY STAGE", variant: "gray" },
    ],
    upvotes: 85,
  },
  {
    id: "c4",
    name: "HealthPulse",
    description: "Giyilebilir teknolojilerle gerçek zamanlı sağlık analitiği.",
    logoIcon: "H",
    logoBg: "bg-bridge-dark",
    tags: [
      { label: "HEALTHTECH", variant: "green" },
      { label: "PRE-SEED", variant: "gray" },
    ],
    upvotes: 76,
  },
  {
    id: "c5",
    name: "EduSpark",
    description: "Yapay zeka destekli kişiselleştirilmiş eğitim platformu.",
    logoIcon: "E",
    logoBg: "bg-violet-900",
    tags: [
      { label: "EDTECH", variant: "purple" },
      { label: "SEED", variant: "blue" },
    ],
    upvotes: 64,
  },
];
