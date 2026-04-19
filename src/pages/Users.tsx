import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { UsersTable } from "@/features/users/UsersTable";
import { UserFormDialog, type UserFormValues } from "@/features/users/UserFormDialog";
import { useUsers } from "@/hooks/useUsers";
import { usePagination } from "@/hooks/usePagination";
import type { User } from "@/types";

const Users = () => {
  const { users, loading, createUser, updateUser, removeUser } = useUsers();
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [pendingDelete, setPendingDelete] = useState<User | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [users, query]);

  const { paginated, page, totalPages, next, prev, setPage } = usePagination(filtered, 8);

  const handleSubmit = async (values: UserFormValues) => {
    if (editing) await updateUser(editing.id, values);
    else await createUser(values);
  };

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (u: User) => { setEditing(u); setFormOpen(true); };

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Users</h1>
          <p className="text-sm text-muted-foreground">Manage your team members and their permissions.</p>
        </div>
        <Button onClick={openCreate} className="shadow-elegant">
          <Plus className="mr-2 h-4 w-4" /> Invite user
        </Button>
      </header>

      <Card className="border-border/60 shadow-elegant">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search by name or email…"
              className="pl-9"
              aria-label="Search users"
            />
          </div>
          <p className="text-xs text-muted-foreground">{filtered.length} {filtered.length === 1 ? "user" : "users"}</p>
        </div>

        <UsersTable users={paginated} loading={loading} onEdit={openEdit} onDelete={setPendingDelete} />

        <div className="flex items-center justify-between border-t border-border p-4">
          <p className="text-xs text-muted-foreground">Page {page} of {totalPages}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={prev} disabled={page === 1}>Previous</Button>
            <Button variant="outline" size="sm" onClick={next} disabled={page === totalPages}>Next</Button>
          </div>
        </div>
      </Card>

      <UserFormDialog open={formOpen} onOpenChange={setFormOpen} initialValue={editing} onSubmit={handleSubmit} />

      <AlertDialog open={!!pendingDelete} onOpenChange={(o) => !o && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this user?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. {pendingDelete?.name} will lose access immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={async () => {
                if (pendingDelete) await removeUser(pendingDelete.id);
                setPendingDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Users;
