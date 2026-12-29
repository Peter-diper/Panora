"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { LockKeyhole, Pencil } from "lucide-react";
import { updateProfileSchema } from "@/lib/validators";
import { updateProfile } from "@/lib/actions/user.actions";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";

type NameForm = z.infer<typeof updateProfileSchema>;

export default function ProfileForm() {
  const { data: session, update } = useSession();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const name = session?.user?.name ?? "";
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NameForm>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { name },
  });

  async function saveName(values: NameForm) {
    const result = await updateProfile(values);
    if (!result.success) {
      toast.add({ type: "error", description: result.message });
      return;
    }

    await update({ user: { name: values.name } });
    setEditing(false);
    router.refresh();
    toast.add({ type: "success", description: result.message });
  }

  return (
    <section className="divide-y overflow-hidden rounded-3xl border bg-card">
      <div className="flex items-center gap-4 bg-storefront px-5 py-6 text-storefront-ink sm:px-7">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-xl font-semibold text-primary-foreground"
        >
          {name.charAt(0).toUpperCase()}
        </span>
        <h1 className="text-2xl font-semibold tracking-tight">My account</h1>
      </div>

      <div className="p-5 sm:px-7">
        {editing ? (
          <form onSubmit={handleSubmit(saveName)} className="space-y-3">
            <Label htmlFor="account-name">Name</Label>
            <Input
              id="account-name"
              autoComplete="name"
              autoFocus
              readOnly={isSubmitting}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="h-11"
              {...register("name")}
            />
            <FieldError id="name-error" errors={[errors.name]} />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={isSubmitting}
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Saving…" : "Save name"}
              </Button>
            </div>
          </form>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="mt-1 font-medium wrap-anywhere">{name}</p>
            </div>
            <Button
              variant="outline"
              aria-label="Change name"
              onClick={() => {
                reset({ name });
                setEditing(true);
              }}
            >
              <Pencil aria-hidden="true" /> Change
            </Button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 p-5 sm:px-7">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Email</p>
          <p className="mt-1 font-medium wrap-anywhere">
            {session?.user?.email}
          </p>
        </div>
        <Button variant="outline" aria-label="Change email" disabled>
          <LockKeyhole aria-hidden="true" /> Change
        </Button>
      </div>
    </section>
  );
}
