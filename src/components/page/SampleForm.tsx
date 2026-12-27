"use client";

import { useActionState } from "react";
import Link from "next/link";
import { sendSampleRequest, type RequestState } from "@/actions/sampleRequest";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

interface SampleFormProps {
  copy: Record<
    | "name" | "email" | "company" | "website" | "optional" | "goal" | "goalHint" | "submit" | "sending"
    | "consent" | "consentLink" | "success" | "invalid" | "failure",
    string
  >;
}

const initial: RequestState = { status: "idle", fields: [], values: {} };
const inputClass =
  "mt-2 block w-full rounded-control border border-muted bg-paper px-4 py-3 aria-invalid:border-2 aria-invalid:border-accent";

export function SampleForm({ copy }: SampleFormProps) {
  const [state, action, pending] = useActionState(sendSampleRequest, initial);

  if (state.status === "success") {
    return (
      <p role="status" className="text-lead">
        {copy.success}
      </p>
    );
  }

  const field = (name: "name" | "email" | "company" | "website") => ({
    id: name,
    name,
    defaultValue: state.values[name],
    "aria-invalid": state.fields.includes(name) || undefined,
    className: inputClass,
  });

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className="font-medium">
        {copy.name}
        <input {...field("name")} required maxLength={100} autoComplete="name" />
      </label>
      <label className="font-medium">
        {copy.email}
        <input {...field("email")} type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label className="font-medium">
        {copy.company}
        <input {...field("company")} required maxLength={150} autoComplete="organization" />
      </label>
      <label className="font-medium">
        {copy.website} <span className="font-normal text-muted">({copy.optional})</span>
        <input {...field("website")} maxLength={300} inputMode="url" autoComplete="url" />
      </label>
      <div className="sm:col-span-2">
        <label htmlFor="goal" className="font-medium">
          {copy.goal}
        </label>
        <p id="goal-hint" className="text-small text-muted">
          {copy.goalHint}
        </p>
        <textarea
          id="goal"
          name="goal"
          required
          rows={4}
          maxLength={2000}
          aria-describedby="goal-hint"
          aria-invalid={state.fields.includes("goal") || undefined}
          defaultValue={state.values.goal}
          className={inputClass}
        />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Fax
          <input name="fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <div role="alert" className={cn("font-medium", state.status !== "idle" && "mb-4")}>
          {state.status === "invalid" && copy.invalid}
          {state.status === "failure" && (
            <>
              {copy.failure}{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            </>
          )}
        </div>
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-full bg-accent px-6 font-semibold text-paper transition-colors duration-150 hover:bg-accent-dark disabled:opacity-70"
        >
          {pending ? copy.sending : copy.submit}
        </button>
        <p className="mt-4 text-small text-muted">
          {copy.consent}{" "}
          <Link href="/privacy" className="underline underline-offset-4 hover:text-accent">
            {copy.consentLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
