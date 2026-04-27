"use client";

import { useState } from "react";
import { api } from "@/lib/api";

type ContactInquiry = {
  _id: string;
  projectType: string;
  services: string[];
  timeline: string;
  budget: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  brief: string;
  fileUrl?: string;
  status: string;
  createdAt: string;
};

type JobApplication = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl?: string;
  softwareSkills: string[];
  experience: string;
  resumeUrl?: string;
  coverNote: string;
  status: string;
  createdAt: string;
};

type AdminUser = {
  id: string;
  email: string;
  role: string;
};

export function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [contacts, setContacts] = useState<ContactInquiry[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [activeTab, setActiveTab] = useState<"contacts" | "applications">("contacts");

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/login", { email, password });
      const accessToken = response.data?.accessToken as string | undefined;
      const refreshToken = response.data?.refreshToken as string | undefined;
      const loggedInUser = response.data?.user as AdminUser | undefined;

      if (!accessToken || !loggedInUser) {
        throw new Error("Invalid login response");
      }

      window.localStorage.setItem("spellbound_access_token", accessToken);
      if (refreshToken) {
        window.localStorage.setItem("spellbound_refresh_token", refreshToken);
      }

      setUser(loggedInUser);

      const [contactRes, applicationsRes] = await Promise.all([
        api.get("/api/contact"),
        api.get("/api/careers/applications"),
      ]);

      setContacts(Array.isArray(contactRes.data) ? contactRes.data : []);
      setApplications(Array.isArray(applicationsRes.data) ? applicationsRes.data : []);
    } catch {
      setError("Login failed. Check admin credentials and backend availability.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // noop
    }

    window.localStorage.removeItem("spellbound_access_token");
    window.localStorage.removeItem("spellbound_refresh_token");
    setUser(null);
    setContacts([]);
    setApplications([]);
    setEmail("");
    setPassword("");
  };

  if (!user) {
    return (
      <form onSubmit={handleLogin} className="mx-auto grid w-full max-w-xl gap-4 rounded-2xl border border-border bg-surface p-6">
        <p className="text-sm text-text-muted">Admin Login</p>

        <label className="text-sm">
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            required
          />
        </label>

        <label className="text-sm">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-black/30 px-3 py-2"
            required
          />
        </label>

        {error ? <p className="text-sm text-red-300">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full border border-accent bg-accent px-5 py-2 text-sm font-medium text-black disabled:opacity-70"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
        <p className="text-sm text-text-muted">
          Signed in as <span className="text-text-primary">{user.email}</span>
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-border px-4 py-2 text-sm text-text-muted transition hover:text-text-primary"
        >
          Log out
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("contacts")}
          className={activeTab === "contacts" ? "rounded-full border border-accent bg-accent/10 px-4 py-2 text-sm text-accent" : "rounded-full border border-border px-4 py-2 text-sm text-text-muted"}
        >
          Contact Inquiries ({contacts.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("applications")}
          className={activeTab === "applications" ? "rounded-full border border-accent bg-accent/10 px-4 py-2 text-sm text-accent" : "rounded-full border border-border px-4 py-2 text-sm text-text-muted"}
        >
          Applications ({applications.length})
        </button>
      </div>

      {activeTab === "contacts" ? (
        <div className="space-y-4">
          {contacts.length === 0 ? (
            <p className="text-sm text-text-muted">No contact inquiries yet.</p>
          ) : (
            contacts.map((item) => (
              <article key={item._id} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-xs text-text-muted">{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-sm text-text-muted">{item.email} • {item.phone || "No phone"}</p>
                <p className="mt-1 text-sm text-text-muted">Project: {item.projectType || "Not specified"}</p>
                <p className="mt-1 text-sm text-text-muted">Services: {item.services.join(", ") || "None"}</p>
                <p className="mt-3 text-sm text-text-muted">{item.brief}</p>
              </article>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {applications.length === 0 ? (
            <p className="text-sm text-text-muted">No job applications yet.</p>
          ) : (
            applications.map((item) => (
              <article key={item._id} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{item.fullName}</h3>
                  <span className="text-xs text-text-muted">{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-sm text-text-muted">{item.email} • {item.phone}</p>
                <p className="mt-1 text-sm text-text-muted">Role: {item.role} • {item.experience}</p>
                <p className="mt-1 text-sm text-text-muted">Skills: {item.softwareSkills.join(", ") || "None"}</p>
                <p className="mt-3 text-sm text-text-muted">{item.coverNote}</p>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
