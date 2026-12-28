import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact.schema";

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const field = "h-12 rounded-xl bg-background/60 px-4";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);
  const mutation = useMutation({ mutationFn: send });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    try {
      const result = await mutation.mutateAsync({ data: parsed.data });
      if (result.ok) {
        form.reset();
        setSent(true);
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    }
  }

  if (sent) {
    return (
      <div role="status" className="glass flex h-full flex-col items-start justify-center rounded-3xl p-8">
        <CheckCircle2 className="size-10 text-brand-cyan" />
        <p className="mt-5 font-display text-3xl tracking-wide uppercase">Message sent</p>
        <p className="mt-2 text-muted-foreground">Thank you for reaching out.</p>
        <Button variant="glass" size="pill" className="mt-6" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" name="name" autoComplete="name" maxLength={100} className={field} aria-invalid={!!errors.name} />
          {errors.name ? <p className="text-sm text-destructive">{errors.name}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={255} className={field} aria-invalid={!!errors.email} />
          {errors.email ? <p className="text-sm text-destructive">{errors.email}</p> : null}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Input id="contact-subject" name="subject" maxLength={150} className={field} aria-invalid={!!errors.subject} />
        {errors.subject ? <p className="text-sm text-destructive">{errors.subject}</p> : null}
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" name="message" rows={6} maxLength={2000} className="rounded-xl bg-background/60 px-4 py-3" aria-invalid={!!errors.message} />
        {errors.message ? <p className="text-sm text-destructive">{errors.message}</p> : null}
      </div>
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Leave this field empty
          <input name="trap" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          Your message could not be sent. Please try again.
        </p>
      ) : null}
      <Button type="submit" variant="gradient" size="pill" disabled={mutation.isPending} className="w-full sm:w-auto">
        <Send /> {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
