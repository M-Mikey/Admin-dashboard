import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const profileSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  company: z.string().min(1, "Company is required"),
  website: z.string().url("Enter a valid URL").or(z.literal("")),
});

const notificationsSchema = z.object({
  productUpdates: z.boolean(),
  weeklyDigest: z.boolean(),
  securityAlerts: z.boolean(),
});

type ProfileValues = z.infer<typeof profileSchema>;
type NotificationsValues = z.infer<typeof notificationsSchema>;

const Settings = () => {
  const { toast } = useToast();

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "Admin User",
      email: "admin@acme.com",
      company: "Acme Inc.",
      website: "https://acme.com",
    },
  });

  const notifForm = useForm<NotificationsValues>({
    resolver: zodResolver(notificationsSchema),
    defaultValues: { productUpdates: true, weeklyDigest: true, securityAlerts: true },
  });

  const saveProfile = profileForm.handleSubmit((values) => {
    toast({ title: "Profile saved", description: `${values.fullName} updated successfully.` });
  });

  const saveNotifications = notifForm.handleSubmit((values) => {
    const enabled = Object.values(values).filter(Boolean).length;
    toast({ title: "Notifications saved", description: `${enabled} channels enabled.` });
  });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account preferences and notifications.</p>
      </header>

      <Card className="border-border/60 shadow-elegant">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Update your personal and company information.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveProfile} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" autoComplete="name" {...profileForm.register("fullName")} />
                {profileForm.formState.errors.fullName && (
                  <p className="text-xs text-destructive">{profileForm.formState.errors.fullName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" autoComplete="email" {...profileForm.register("email")} />
                {profileForm.formState.errors.email && (
                  <p className="text-xs text-destructive">{profileForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" {...profileForm.register("company")} />
                {profileForm.formState.errors.company && (
                  <p className="text-xs text-destructive">{profileForm.formState.errors.company.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input id="website" type="url" placeholder="https://" {...profileForm.register("website")} />
                {profileForm.formState.errors.website && (
                  <p className="text-xs text-destructive">{profileForm.formState.errors.website.message}</p>
                )}
              </div>
            </div>
            <Separator />
            <div className="flex justify-end">
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="border-border/60 shadow-elegant">
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what you want to be notified about.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={saveNotifications} className="space-y-1" noValidate>
            {[
              { name: "productUpdates" as const, title: "Product updates", desc: "New features, improvements, and changelogs." },
              { name: "weeklyDigest" as const, title: "Weekly digest", desc: "A summary of your account activity each Monday." },
              { name: "securityAlerts" as const, title: "Security alerts", desc: "Critical security notices for your workspace." },
            ].map((item, i, arr) => (
              <div key={item.name}>
                <div className="flex items-center justify-between py-3">
                  <div className="space-y-0.5">
                    <Label htmlFor={item.name} className="text-sm font-medium">{item.title}</Label>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch
                    id={item.name}
                    checked={notifForm.watch(item.name)}
                    onCheckedChange={(v) => notifForm.setValue(item.name, v)}
                  />
                </div>
                {i < arr.length - 1 && <Separator />}
              </div>
            ))}
            <Separator className="my-2" />
            <div className="flex justify-end pt-2">
              <Button type="submit">Save preferences</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
