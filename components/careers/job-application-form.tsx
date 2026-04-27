"use client";

import { useMemo, useState } from "react";
import { api } from "@/lib/api";
import type { CareerRole } from "@/lib/site-data";

const softwareOptions = ["Nuke", "SilhouetteFX", "Mocha", "3DEqualizer", "After Effects", "Maya", "Houdini"];
const experienceOptions = ["Fresher", "1-2 years", "3-5 years", "5+ years"];

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl: string;
  softwareSkills: string[];
  experience: string;
  resume?: File;
  coverNote: string;
};

type JobApplicationFormProps = {
  roles: CareerRole[];
  selectedRole: string;
};

export function JobApplicationForm({ roles, selectedRole }: JobApplicationFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    role: selectedRole,
    portfolioUrl: "",
    softwareSkills: [],
    experience: "",
    coverNote: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");

  const roleOptions = useMemo(() => roles.map((role) => role.title), [roles]);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSkill = (skill: string) => {
    setValues((prev) => ({
      ...prev,
      softwareSkills: prev.softwareSkills.includes(skill)
        ? prev.softwareSkills.filter((item) => item !== skill)
        : [...prev.softwareSkills, skill],
    }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!values.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!values.email.includes("@")) nextErrors.email = "Valid email is required.";
    if (!values.phone.trim()) nextErrors.phone = "Phone is required.";
    if (!values.role) nextErrors.role = "Please select a role.";
    if (values.portfolioUrl && !/^https?:\/\//.test(values.portfolioUrl)) {
      nextErrors.portfolioUrl = "Portfolio URL must start with http:// or https://";
    }
    if (!values.experience) nextErrors.experience = "Select experience level.";
    if (!values.coverNote.trim()) nextErrors.coverNote = "Cover note is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitError("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("fullName", values.fullName);
      payload.append("email", values.email);
      payload.append("phone", values.phone);
      payload.append("role", values.role);
      payload.append("portfolioUrl", values.portfolioUrl);
      payload.append("experience", values.experience);
      payload.append("coverNote", values.coverNote);
      payload.append("softwareSkills", JSON.stringify(values.softwareSkills));

      if (values.resume) {
        payload.append("resume", values.resume);
      }

      await api.post("/api/careers/apply", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setSubmitted(true);
    } catch {
      setSubmitError("Unable to submit your application right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
        Application submitted for <strong>{values.role}</strong>. Our hiring team will review and respond soon.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
      <label className="text-sm">
        Full Name
        <input
          type="text"
          value={values.fullName}
          onChange={(event) => updateField("fullName", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
        {errors.fullName ? <span className="mt-1 block text-xs text-red-300">{errors.fullName}</span> : null}
      </label>

      <label className="text-sm">
        Email
        <input
          type="email"
          value={values.email}
          onChange={(event) => updateField("email", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
        {errors.email ? <span className="mt-1 block text-xs text-red-300">{errors.email}</span> : null}
      </label>

      <label className="text-sm">
        Phone
        <input
          type="tel"
          value={values.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
        {errors.phone ? <span className="mt-1 block text-xs text-red-300">{errors.phone}</span> : null}
      </label>

      <label className="text-sm">
        Role Applying For
        <select
          value={values.role}
          onChange={(event) => updateField("role", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        >
          <option value="">Select role</option>
          {roleOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.role ? <span className="mt-1 block text-xs text-red-300">{errors.role}</span> : null}
      </label>

      <label className="text-sm md:col-span-2">
        Portfolio / Reel URL
        <input
          type="url"
          value={values.portfolioUrl}
          onChange={(event) => updateField("portfolioUrl", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
        {errors.portfolioUrl ? <span className="mt-1 block text-xs text-red-300">{errors.portfolioUrl}</span> : null}
      </label>

      <fieldset className="md:col-span-2">
        <legend className="text-sm">Software Skills</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {softwareOptions.map((skill) => (
            <label key={skill} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
              <input
                type="checkbox"
                checked={values.softwareSkills.includes(skill)}
                onChange={() => toggleSkill(skill)}
              />
              {skill}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="text-sm">
        Years of Experience
        <select
          value={values.experience}
          onChange={(event) => updateField("experience", event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        >
          <option value="">Select experience</option>
          {experienceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.experience ? <span className="mt-1 block text-xs text-red-300">{errors.experience}</span> : null}
      </label>

      <label className="text-sm">
        Resume Upload
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(event) => updateField("resume", event.target.files?.[0])}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
      </label>

      <label className="text-sm md:col-span-2">
        Cover Note
        <textarea
          value={values.coverNote}
          onChange={(event) => updateField("coverNote", event.target.value)}
          rows={4}
          className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
        />
        {errors.coverNote ? <span className="mt-1 block text-xs text-red-300">{errors.coverNote}</span> : null}
      </label>

      <div className="md:col-span-2">
        {submitError ? <p className="mb-3 text-sm text-red-300">{submitError}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-full border border-accent bg-accent px-5 py-2 text-sm font-medium text-black transition hover:opacity-90"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}
