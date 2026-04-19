import type { User } from "@/types";
import { mockUsers } from "./mockData";

const SIMULATED_LATENCY_MS = 250;
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

let users: User[] = [...mockUsers];

export const usersService = {
  async list(): Promise<User[]> {
    await delay(SIMULATED_LATENCY_MS);
    return [...users];
  },

  async create(input: Omit<User, "id" | "createdAt">): Promise<User> {
    await delay(SIMULATED_LATENCY_MS);
    const newUser: User = {
      ...input,
      id: `u_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    users = [newUser, ...users];
    return newUser;
  },

  async update(id: string, patch: Partial<Omit<User, "id" | "createdAt">>): Promise<User> {
    await delay(SIMULATED_LATENCY_MS);
    users = users.map((u) => (u.id === id ? { ...u, ...patch } : u));
    const updated = users.find((u) => u.id === id);
    if (!updated) throw new Error("User not found");
    return updated;
  },

  async remove(id: string): Promise<void> {
    await delay(SIMULATED_LATENCY_MS);
    users = users.filter((u) => u.id !== id);
  },
};
