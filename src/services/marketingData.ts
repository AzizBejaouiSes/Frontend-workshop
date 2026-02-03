/**
 * Dataset d'exemple conforme au sujet du Workshop Frontend Tableau de Bord Marketing
 */
export interface Kpis {
  visitors: number;
  conversions: number;
  conversionRate: number;
  bounceRate: number;
}

export interface TrafficPoint {
  date: string;
  visitors: number;
}

export interface ChannelItem {
  name: string;
  value: number;
}

export interface CampaignRow {
  id: string;
  name: string;
  roi: number;
  cost: number;
  conversions: number;
  status: string;
}

export interface SourceRow {
  source: string;
  visits: number;
  conversions: number;
  rate: number;
}

export interface LocationPoint {
  name: string;
  lat: number;
  lng: number;
  visitors: number;
}

export interface MarketingData {
  kpis: Kpis;
  traffic: TrafficPoint[];
  channels: ChannelItem[];
  campaigns: CampaignRow[];
  sources: SourceRow[];
  locations: LocationPoint[];
  topPages: { page: string; visits: number }[];
}

// Données conformes au sujet + extensions pour le dashboard complet
export const marketingData: MarketingData = {
  kpis: {
    visitors: 12450,
    conversions: 320,
    conversionRate: 2.57,
    bounceRate: 42.3,
  },
  traffic: [
    { date: "2023-10-01", visitors: 4200 },
    { date: "2023-10-02", visitors: 5300 },
    { date: "2023-10-03", visitors: 4800 },
    { date: "2023-10-04", visitors: 6200 },
    { date: "2023-10-05", visitors: 5800 },
    { date: "2023-10-06", visitors: 7100 },
    { date: "2023-10-07", visitors: 6500 },
    { date: "2023-10-08", visitors: 5900 },
    { date: "2023-10-09", visitors: 7200 },
    { date: "2023-10-10", visitors: 6800 },
  ],
  channels: [
    { name: "Organic", value: 40 },
    { name: "Direct", value: 25 },
    { name: "Social", value: 20 },
    { name: "Email", value: 10 },
    { name: "Referral", value: 5 },
  ],
  campaigns: [
    {
      id: "1",
      name: "Campagne Google Ads",
      roi: 3.2,
      cost: 1200,
      conversions: 85,
      status: "active",
    },
    {
      id: "2",
      name: "Campagne Facebook",
      roi: 2.8,
      cost: 800,
      conversions: 62,
      status: "active",
    },
    {
      id: "3",
      name: "Newsletter Q3",
      roi: 4.1,
      cost: 200,
      conversions: 45,
      status: "completed",
    },
    {
      id: "4",
      name: "Influenceurs",
      roi: 2.1,
      cost: 1500,
      conversions: 38,
      status: "active",
    },
  ],
  sources: [
    { source: "Google", visits: 5200, conversions: 156, rate: 3.0 },
    { source: "Facebook", visits: 3100, conversions: 78, rate: 2.5 },
    { source: "Direct", visits: 2800, conversions: 42, rate: 1.5 },
    { source: "Email", visits: 1350, conversions: 44, rate: 3.3 },
  ],
  locations: [
    { name: "Paris", lat: 48.8566, lng: 2.3522, visitors: 4200 },
    { name: "Lyon", lat: 45.764, lng: 4.8357, visitors: 2100 },
    { name: "Marseille", lat: 43.2965, lng: 5.3698, visitors: 1800 },
    { name: "Toulouse", lat: 43.6047, lng: 1.4442, visitors: 1200 },
  ],
  topPages: [
    { page: "/accueil", visits: 8500 },
    { page: "/produits", visits: 6200 },
    { page: "/contact", visits: 4100 },
    { page: "/blog", visits: 3800 },
    { page: "/tarifs", visits: 2900 },
  ],
};

export default marketingData;
