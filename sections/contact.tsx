"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(4, "Please enter a subject."),
  message: z.string().min(12, "Please share a little more detail.")
});

type ContactValues = z.infer<typeof schema>;

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful }
  } = useForm<ContactValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: ContactValues) {
    const subject = encodeURIComponent(values.subject);
    const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`);
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    reset();
  }

  return (
    <section id="contact" className="py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="Contact" title="Let's build something sharp and useful." />
        <Reveal className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="glass rounded-[28px] p-7">
            <h3 className="font-display text-2xl font-semibold">Project availability</h3>
            <p className="mt-4 leading-8 text-neutral-600">
              I&apos;m open to frontend projects, landing pages, Firebase-powered apps, UI implementation, and performance-focused improvements.
            </p>
            <div className="mt-8 rounded-3xl border border-black/10 bg-black/[0.04] p-5 text-sm text-neutral-700">
              Response time: usually within 24 hours.
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-[28px] p-6 sm:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input {...register("name")} className="field" placeholder="Your name" />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input {...register("email")} className="field" placeholder="you@example.com" />
              </Field>
            </div>
            <Field label="Subject" error={errors.subject?.message}>
              <input {...register("subject")} className="field" placeholder="Project inquiry" />
            </Field>
            <Field label="Message" error={errors.message?.message}>
              <textarea {...register("message")} className="field min-h-36 resize-none pt-4" placeholder="Tell me about the project..." />
            </Field>
            <button type="submit" className="mt-3 inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 text-sm font-semibold text-white transition hover:bg-neutral-800">
              <Send className="mr-2 size-4" /> Send Message
            </button>
            {isSubmitSuccessful ? <p className="mt-4 text-sm text-neutral-700">Opening your email client with the message ready.</p> : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="mb-5 block">
      <span className="mb-2 block text-sm font-medium text-neutral-700">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-sm text-red-300">{error}</span> : null}
    </label>
  );
}
