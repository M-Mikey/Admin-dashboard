import type { User, Kpi, RevenuePoint, TrafficSource } from "@/types";

export const mockKpis: Kpi[] = [
  { label: "Total Revenue", value: "$128,430", delta: 12.5, trend: "up" },
  { label: "Active Users", value: "8,420", delta: 4.2, trend: "up" },
  { label: "Conversion Rate", value: "3.84%", delta: -0.6, trend: "down" },
  { label: "Avg. Session", value: "4m 32s", delta: 8.1, trend: "up" },
];

export const mockRevenue: RevenuePoint[] = [
  { month: "Jan", revenue: 42000, expenses: 28000 },
  { month: "Feb", revenue: 51000, expenses: 31000 },
  { month: "Mar", revenue: 48000, expenses: 29500 },
  { month: "Apr", revenue: 61000, expenses: 34000 },
  { month: "May", revenue: 72000, expenses: 38000 },
  { month: "Jun", revenue: 68000, expenses: 36500 },
  { month: "Jul", revenue: 84000, expenses: 41000 },
  { month: "Aug", revenue: 91000, expenses: 43500 },
  { month: "Sep", revenue: 87000, expenses: 42000 },
  { month: "Oct", revenue: 102000, expenses: 47000 },
  { month: "Nov", revenue: 115000, expenses: 51000 },
  { month: "Dec", revenue: 128430, expenses: 54000 },
];

export const mockTrafficSources: TrafficSource[] = [
  { source: "Organic", visits: 4820 },
  { source: "Direct", visits: 3210 },
  { source: "Referral", visits: 1890 },
  { source: "Social", visits: 2540 },
  { source: "Email", visits: 1320 },
];

export const mockUsers: User[] = [
  { id: "u_001", name: "Ada Lovelace", email: "ada@example.com", role: "Admin", status: "active", createdAt: "2024-01-12" },
  { id: "u_002", name: "Linus Torvalds", email: "linus@example.com", role: "Editor", status: "active", createdAt: "2024-02-03" },
  { id: "u_003", name: "Grace Hopper", email: "grace@example.com", role: "Admin", status: "active", createdAt: "2024-02-19" },
  { id: "u_004", name: "Alan Turing", email: "alan@example.com", role: "Viewer", status: "invited", createdAt: "2024-03-08" },
  { id: "u_005", name: "Margaret Hamilton", email: "margaret@example.com", role: "Editor", status: "active", createdAt: "2024-03-22" },
  { id: "u_006", name: "Dennis Ritchie", email: "dennis@example.com", role: "Editor", status: "suspended", createdAt: "2024-04-01" },
  { id: "u_007", name: "Barbara Liskov", email: "barbara@example.com", role: "Admin", status: "active", createdAt: "2024-04-14" },
  { id: "u_008", name: "Donald Knuth", email: "donald@example.com", role: "Viewer", status: "active", createdAt: "2024-05-02" },
  { id: "u_009", name: "Edsger Dijkstra", email: "edsger@example.com", role: "Editor", status: "active", createdAt: "2024-05-19" },
  { id: "u_010", name: "Ken Thompson", email: "ken@example.com", role: "Viewer", status: "invited", createdAt: "2024-06-04" },
  { id: "u_011", name: "Bjarne Stroustrup", email: "bjarne@example.com", role: "Editor", status: "active", createdAt: "2024-06-21" },
  { id: "u_012", name: "Brendan Eich", email: "brendan@example.com", role: "Admin", status: "active", createdAt: "2024-07-09" },
  { id: "u_013", name: "Guido van Rossum", email: "guido@example.com", role: "Editor", status: "active", createdAt: "2024-07-25" },
  { id: "u_014", name: "James Gosling", email: "james@example.com", role: "Viewer", status: "suspended", createdAt: "2024-08-11" },
  { id: "u_015", name: "Anders Hejlsberg", email: "anders@example.com", role: "Admin", status: "active", createdAt: "2024-09-01" },
];
