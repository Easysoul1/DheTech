"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconArrowUpRight, IconCheck } from "@tabler/icons-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { contactTopics } from "@/lib/content";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter a valid email address, like you@example.com."),
  topic: z.enum(contactTopics, "Please choose a topic."),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters so we can help properly.")
    .max(1200, "Message must be 1200 characters or fewer."),
  consent: z
    .boolean()
    .refine((value) => value === true, "Please confirm we can reply to you."),
});

type FormValues = z.infer<typeof schema>;

const fieldBase =
  "w-full rounded-[12px] border border-line bg-white px-4 py-3 text-[16px] text-ink placeholder:text-body/60 transition-colors focus:border-green focus:outline-none focus-visible:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      topic: contactTopics[0],
      message: "",
      consent: false,
    },
  });

  const onSubmit = (values: FormValues) => {
    const subject = encodeURIComponent(`[${values.topic}] Website enquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nTopic: ${values.topic}\n\n${values.message}`,
    );

    // No backend is connected to this project, so the form hands the message
    // to the visitor's own email client instead of pretending to send it.
    window.location.assign(
      `mailto:info@dhetech.com.ng?subject=${subject}&body=${body}`,
    );
    setStatus("ready");
  };

  if (status === "ready") {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center rounded-[20px] border border-green/25 bg-white p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-green text-white">
          <IconCheck aria-hidden="true" className="size-6" stroke={2} />
        </span>
        <h2 className="mt-6 text-[26px] font-medium tracking-[-0.02em] text-ink">
          Your message is ready to send
        </h2>
        <p className="mt-3 max-w-[420px] text-[16px] leading-[1.6] text-body">
          Your email app should have opened with the message filled in. Press
          send there and we&apos;ll reply within one business day.
        </p>
        <p className="mt-4 text-[15px] leading-[1.6] text-body">
          Nothing opened? Email us directly at{" "}
          <a
            href="mailto:info@dhetech.com.ng"
            className="font-medium text-green underline underline-offset-4"
          >
            info@dhetech.com.ng
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-pill border border-line-strong px-5 py-2.5 text-[15px] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
        >
          Edit another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact DHETech"
      className="rounded-[20px] border border-line bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[14px] font-medium text-ink"
          >
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Jordan Lee"
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={`${fieldBase} ${errors.name ? "border-[#b3261e]" : ""}`}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[14px] font-medium text-ink"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${fieldBase} ${errors.email ? "border-[#b3261e]" : ""}`}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="topic"
          className="mb-2 block text-[14px] font-medium text-ink"
        >
          What is this about?
        </label>
        <select
          id="topic"
          aria-invalid={errors.topic ? "true" : undefined}
          aria-describedby={errors.topic ? "topic-error" : undefined}
          className={`${fieldBase} appearance-none bg-[url('/icons/chevron-down.svg')] bg-[length:16px_16px] bg-[right_1rem_center] bg-no-repeat pr-11 ${
            errors.topic ? "border-[#b3261e]" : ""
          }`}
          {...register("topic")}
        >
          {contactTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
        {errors.topic ? (
          <p id="topic-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
            {errors.topic.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="mb-2 block text-[14px] font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell us what you would like to learn or ask about."
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${fieldBase} resize-y ${errors.message ? "border-[#b3261e]" : ""}`}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor="consent"
          className="flex items-start gap-3 text-[14px] leading-[1.5] text-body"
        >
          <input
            id="consent"
            type="checkbox"
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4 shrink-0 rounded-[3px] border-line text-green accent-[#0e883d]"
            {...register("consent")}
          />
          <span>
            I agree that DHETech may reply to the email address I provided
            about this enquiry.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-pill bg-green px-6 py-4 text-[16px] font-medium leading-none text-white transition-colors duration-300 hover:bg-ink disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        Send message
        <IconArrowUpRight
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-hover:rotate-45"
          stroke={1.8}
        />
      </button>

      <p className="mt-4 text-[13px] leading-[1.5] text-body">
        This site has no backend connected. Submitting opens your email app
        with the message filled in, so nothing is stored on a server.
      </p>
    </form>
  );
}
