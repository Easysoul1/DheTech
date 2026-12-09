"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { contactTopics, programs } from "@/lib/content";

const programOptions = programs.map((program) => program.title);

const schema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter a valid email address, like you@example.com."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number.")
    .regex(
      /^\+?[0-9\s().-]{7,20}$/,
      "Enter a valid phone number, like 08012345678.",
    ),
  topic: z.enum(contactTopics, "Please choose a topic."),
  program: z
    .string()
    .trim()
    .refine(
      (value) => programOptions.includes(value),
      "Please choose a program of interest.",
    ),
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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      topic: contactTopics[0],
      program: programOptions[0],
      message: "",
      consent: false,
    },
  });

  // React Hook Form + Zod validate first; once valid, hand the form over to
  // Web3Forms with a native submission. Calling form.submit() posts the
  // fields (by their name attributes) to the form's action URL and, unlike a
  // synthesized submit event, does not re-enter this handler.
  // Capture the form element synchronously, before handleSubmit: RHF awaits
  // the validator before invoking the callback, and by then React has
  // cleared event.currentTarget — reading it inside the callback silently
  // does nothing (valid forms would appear to send but never post).
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    void handleSubmit(() => form.submit())(event);
  };

  return (
    <form
      action="https://api.web3forms.com/submit"
      method="POST"
      onSubmit={handleFormSubmit}
      noValidate
      aria-label="Contact DHETech"
      className="rounded-[20px] border border-line bg-white p-6 sm:p-8"
    >
      <input type="hidden" name="access_key" value="122adcc5-f901-43e1-829e-f6cf7159c92c" />
      <input
        type="hidden"
        name="subject"
        value="New DHETech Contact Form Submission"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="full_name"
            className="mb-2 block text-[14px] font-medium text-ink"
          >
            Full name
          </label>
          <input
            id="full_name"
            type="text"
            autoComplete="name"
            placeholder="Jordan Lee"
            aria-invalid={errors.full_name ? "true" : undefined}
            aria-describedby={errors.full_name ? "full_name-error" : undefined}
            className={`${fieldBase} ${errors.full_name ? "border-[#b3261e]" : ""}`}
            {...register("full_name")}
          />
          {errors.full_name ? (
            <p id="full_name-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
              {errors.full_name.message}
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
          htmlFor="phone"
          className="mb-2 block text-[14px] font-medium text-ink"
        >
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="e.g., 08012345678"
          aria-invalid={errors.phone ? "true" : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={`${fieldBase} ${errors.phone ? "border-[#b3261e]" : ""}`}
          {...register("phone")}
        />
        {errors.phone ? (
          <p id="phone-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
            {errors.phone.message}
          </p>
        ) : null}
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
          className={`${fieldBase} appearance-none select-chevron pr-11 ${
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
          htmlFor="program"
          className="mb-2 block text-[14px] font-medium text-ink"
        >
          Program of Interest
        </label>
        <select
          id="program"
          aria-invalid={errors.program ? "true" : undefined}
          aria-describedby={errors.program ? "program-error" : undefined}
          className={`${fieldBase} appearance-none select-chevron pr-11 ${
            errors.program ? "border-[#b3261e]" : ""
          }`}
          {...register("program")}
        >
          {programOptions.map((program) => (
            <option key={program} value={program}>
              {program}
            </option>
          ))}
        </select>
        {errors.program ? (
          <p id="program-error" role="alert" className="mt-2 text-[13px] text-[#b3261e]">
            {errors.program.message}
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
        Submitting this form will send your message directly to our team. We
        usually respond within one business day.
      </p>
    </form>
  );
}
