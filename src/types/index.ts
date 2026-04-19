export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "active" | "invited" | "suspended";
  createdAt: string;
  avatar?: string;
}

export interface Kpi {
  label: string;
  value: string;
  delta: number;
  trend: "up" | "down";
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  expenses: number;
}

export interface TrafficSource {
  source: string;
  visits: number;
}
