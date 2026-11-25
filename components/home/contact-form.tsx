"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { profile } from "@/content/profile";
import { contactSchema, contactTopics, type ContactInput } from "@/lib/contact-schema";

type Status = "idle" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", topic: "A role", message: "", company: "" },
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  async function onSubmit(values: ContactInput) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(data.message ?? "Something went wrong.");
      setStatus("sent");
      reset();
      toast("Message sent. 1 row inserted.");
    } catch (error) {
      const reason = error instanceof Error ? error.message : "Something went wrong.";
      toast(`${reason} You can also email ${profile.email}`);
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-6 sm:p-8">
        <p className="font-mono text-xs text-ok">INSERT 0 1</p>
        <p className="text-xl font-semibold text-fg">Thanks, your message is in.</p>
        <p className="text-muted">I read every message myself and reply from my personal email.</p>
        <Button variant="outline" onClick={() => setStatus("idle")}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-5 rounded-lg border border-line bg-surface p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <Input
            id="name"
            autoComplete="name"
            invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-fg">This is about</legend>
        <Controller
          control={control}
          name="topic"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {contactTopics.map((topic) => (
                <Chip key={topic} active={field.value === topic} onClick={() => field.onChange(topic)}>
                  {topic}
                </Chip>
              ))}
            </div>
          )}
        />
      </fieldset>

      <Field id="message" label="Message" hint={`${messageLength} / 2000`} error={errors.message?.message}>
        <Textarea
          id="message"
          invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="What are you working on, and how can I help?"
          {...register("message")}
        />
      </Field>

      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-subtle">Goes straight to my inbox. No newsletter, ever.</p>
        <Button type="submit" disabled={isSubmitting} className="sm:min-w-36">
          {isSubmitting ? "Sending..." : "Send message"}
          {!isSubmitting ? <Send aria-hidden /> : null}
        </Button>
      </div>
    </form>
  );
}
