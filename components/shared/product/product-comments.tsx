"use client";

import { useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ProductComments() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [comments, setComments] = useState<{ id: string; message: string }[]>([]);

  return (
    <section className="mt-10 border-t py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight sm:text-2xl">
          <MessageCircle aria-hidden="true" className="size-5 sm:size-6" />
          Comments
        </h2>
        <Button
          ref={toggle}
          type="button"
          variant="outline"
          size="sm"
          className="h-10 rounded-full bg-muted/50 px-4 hover:bg-muted"
          aria-expanded={open}
          aria-controls="comment-form"
          onClick={() => setOpen(!open)}
        >
          {open && <X aria-hidden="true" className="size-4" />}
          {open ? "Close form" : "Add a comment"}
        </Button>
      </div>
      <div
        id="comment-form"
        inert={!open}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 motion-safe:ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-clip [overflow-clip-margin:4px]">
          <form
            className="max-w-2xl space-y-4 pt-5"
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const message = String(new FormData(form).get("message") ?? "").trim();
              if (!message) return;
              const comment = { id: crypto.randomUUID(), message };
              setComments((current) => [comment, ...current]);
              form.reset();
              setOpen(false);
              toggle.current?.focus();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="comment-message">Message</Label>
              <Textarea
                id="comment-message"
                name="message"
                placeholder="Share your experience with this product…"
                required
                maxLength={2000}
                className="min-h-24 rounded-xl"
                onChange={({ currentTarget }) => currentTarget.setCustomValidity(
                  currentTarget.value.trim() ? "" : "Enter a message."
                )}
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="w-full max-w-sm space-y-2">
                <Label htmlFor="comment-email">Email (private)</Label>
                <Input id="comment-email" type="email" required autoComplete="email" className="rounded-xl" />
              </div>
              <Button type="submit" variant="outline" className="self-end">Post comment</Button>
            </div>
            <p className="text-xs text-muted-foreground">Local preview · Comments clear on reload.</p>
          </form>
        </div>
      </div>
      <div className="mt-6 divide-y border-t" aria-live="polite">
        {comments.map((comment) => (
          <article key={comment.id} className="space-y-2 py-5">
            <h3 className="font-semibold">You</h3>
            <p className="whitespace-pre-wrap wrap-anywhere leading-relaxed">{comment.message}</p>
          </article>
        ))}
        <article className="space-y-2 py-5">
          <h3 className="font-semibold">
            Sam <span className="ml-2 text-xs font-normal text-muted-foreground">Sample comment</span>
          </h3>
          <p>The photos helped me decide. A close-up of the fabric would be useful too.</p>
        </article>
      </div>
    </section>
  );
}
