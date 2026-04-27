"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

const projectTypes = ["Feature Film", "TV Series", "Commercial", "Short Film / Other"];
const serviceOptions = ["Rotoscopy", "Paint/Prep", "Compositing", "Match Moving", "Rotomation"];
const timelineOptions = ["Within 2 weeks", "2-4 weeks", "1-3 months", "3+ months"];
const budgetOptions = ["Under $10K", "$10K-$50K", "$50K-$200K", "$200K+"];

type FormData = {
  projectType: string;
  services: string[];
  timeline: string;
  budget: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  brief: string;
  file?: File;
};

const steps = ["Project", "Services", "Timeline", "Details"];

export function ContactMultistepForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<FormData>({
    projectType: "",
    services: [],
    timeline: "",
    budget: "",
    name: "",
    company: "",
    email: "",
    phone: "",
    brief: "",
  });

  const next = () => setStep((prev) => Math.min(prev + 1, steps.length - 1));
  const back = () => setStep((prev) => Math.max(prev - 1, 0));

  const toggleService = (service: string) => {
    setData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!data.name || !data.email || !data.brief) return;

    setError("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("projectType", data.projectType);
      payload.append("timeline", data.timeline);
      payload.append("budget", data.budget);
      payload.append("name", data.name);
      payload.append("company", data.company);
      payload.append("email", data.email);
      payload.append("phone", data.phone);
      payload.append("brief", data.brief);
      payload.append("services", JSON.stringify(data.services));

      if (data.file) {
        payload.append("file", data.file);
      }

      await api.post("/api/contact", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSubmitted(true);
    } catch {
      setError("Unable to submit inquiry right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6">
        <p className="text-2xl heading-display">Inquiry Submitted</p>
        <p className="mt-2 text-sm text-emerald-200">
          Thanks for reaching out. We respond to all project inquiries within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-surface p-6">
      <div className="mb-6 grid grid-cols-4 gap-2">
        {steps.map((label, index) => (
          <div
            key={label}
            className={cn(
              "rounded-full border px-2 py-1 text-center text-xs",
              index <= step ? "border-accent bg-accent/10 text-accent" : "border-border text-text-muted",
            )}
          >
            {label}
          </div>
        ))}
      </div>

      {step === 0 ? (
        <div className="grid gap-3">
          <p className="text-sm text-text-muted">What kind of project?</p>
          {projectTypes.map((item) => (
            <label key={item} className="flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-sm">
              <input
                type="radio"
                name="projectType"
                checked={data.projectType === item}
                onChange={() => setData((prev) => ({ ...prev, projectType: item }))}
              />
              {item}
            </label>
          ))}
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {serviceOptions.map((service) => (
            <label key={service} className="flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm">
              <input
                type="checkbox"
                checked={data.services.includes(service)}
                onChange={() => toggleService(service)}
              />
              {service}
            </label>
          ))}
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm">
            Timeline
            <select
              value={data.timeline}
              onChange={(event) => setData((prev) => ({ ...prev, timeline: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            >
              <option value="">Select timeline</option>
              {timelineOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            Budget Range
            <select
              value={data.budget}
              onChange={(event) => setData((prev) => ({ ...prev, budget: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            >
              <option value="">Select budget</option>
              {budgetOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <label className="text-sm">
            Name
            <input
              type="text"
              value={data.name}
              onChange={(event) => setData((prev) => ({ ...prev, name: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            Company
            <input
              type="text"
              value={data.company}
              onChange={(event) => setData((prev) => ({ ...prev, company: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            Email
            <input
              type="email"
              value={data.email}
              onChange={(event) => setData((prev) => ({ ...prev, email: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
          <label className="text-sm">
            Phone
            <input
              type="tel"
              value={data.phone}
              onChange={(event) => setData((prev) => ({ ...prev, phone: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
          <label className="text-sm md:col-span-2">
            Project Brief
            <textarea
              rows={4}
              value={data.brief}
              onChange={(event) => setData((prev) => ({ ...prev, brief: event.target.value }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
          <label className="text-sm md:col-span-2">
            File Upload (optional)
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(event) => setData((prev) => ({ ...prev, file: event.target.files?.[0] }))}
              className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            />
          </label>
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-between">
        <button
          type="button"
          onClick={back}
          disabled={step === 0}
          className="rounded-full border border-border px-4 py-2 text-sm disabled:opacity-40"
        >
          Back
        </button>

        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="rounded-full border border-accent px-4 py-2 text-sm text-accent"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black disabled:opacity-70"
          >
            {loading ? "Submitting..." : "Submit Inquiry"}
          </button>
        )}
      </div>

      {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}
    </form>
  );
}
