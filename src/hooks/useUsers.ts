import { useCallback, useEffect, useState } from "react";
import { usersService } from "@/services/usersService";
import type { User } from "@/types";
import { useToast } from "@/hooks/use-toast";

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await usersService.list();
      setUsers(data);
    } catch (e) {
      toast({ title: "Failed to load users", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createUser = useCallback(
    async (input: Omit<User, "id" | "createdAt">) => {
      const created = await usersService.create(input);
      setUsers((prev) => [created, ...prev]);
      toast({ title: "User created", description: created.email });
    },
    [toast]
  );

  const updateUser = useCallback(
    async (id: string, patch: Partial<Omit<User, "id" | "createdAt">>) => {
      const updated = await usersService.update(id, patch);
      setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
      toast({ title: "User updated", description: updated.email });
    },
    [toast]
  );

  const removeUser = useCallback(
    async (id: string) => {
      await usersService.remove(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast({ title: "User deleted" });
    },
    [toast]
  );

  return { users, loading, refresh, createUser, updateUser, removeUser };
}
