"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/config/site";

export function EnrollForm() {
  const searchParams = useSearchParams();
  const initialTrack = searchParams.get("track") ?? "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState(
    initialTrack === "Code Camp 1.0" ||
      initialTrack === "Math Olympiad BaseCamp" ||
      initialTrack === "Not sure yet"
      ? initialTrack
      : ""
  );
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !track) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email, and select a course.",
      });
      return;
    }

    const subject = encodeURIComponent(`Course Enrollment: ${track}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nCourse: ${track}\n\nGoals / Experience:\n${
        message.trim() || "Not specified"
      }`
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: "success",
      text: "Opening your email client to send your enrollment request...",
    });
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-textMuted"
            htmlFor="name"
          >
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            required
            className="w-full rounded-xl border border-borderDefault bg-surfaceElevated px-4 py-2.5 text-sm text-textPrimary placeholder:text-textMuted focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-textMuted"
            htmlFor="email"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
            className="w-full rounded-xl border border-borderDefault bg-surfaceElevated px-4 py-2.5 text-sm text-textPrimary placeholder:text-textMuted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-textMuted"
          htmlFor="track"
        >
          Course you are interested in
        </label>
        <select
          id="track"
          name="track"
          value={track}
          onChange={(e) => setTrack(e.target.value)}
          required
          className="w-full rounded-xl border border-borderDefault bg-surfaceElevated px-4 py-2.5 text-sm text-textPrimary focus:border-accent focus:outline-none"
        >
          <option value="" disabled>
            Select a course
          </option>
          <option value="Code Camp 1.0">
            Code Camp 1.0 — C++ &amp; problem solving from basic
          </option>
          <option value="Math Olympiad BaseCamp">
            Math Olympiad BaseCamp — Math olympiad preparation
          </option>
          <option value="Not sure yet">Not sure yet / need guidance</option>
        </select>
      </div>

      <div>
        <label
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-textMuted"
          htmlFor="message"
        >
          What are you working towards?{" "}
          <span className="font-normal normal-case text-textMuted">
            (optional)
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Which contests or olympiads are you preparing for? Any experience so far?"
          className="w-full rounded-xl border border-borderDefault bg-surfaceElevated px-4 py-2.5 text-sm text-textPrimary placeholder:text-textMuted focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="btn-gradient w-full cursor-pointer rounded-[10px] px-6 py-3 text-sm font-semibold text-white transition-all"
      >
        Join the forum
      </button>

      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm font-medium ${
            status.type === "error" ? "text-rose-400" : "text-emerald-400"
          }`}
        >
          {status.text}
        </p>
      )}

      <p className="text-xs leading-relaxed text-textMuted">
        By submitting, you agree to be contacted about training sessions. We
        never share your details. No spam, ever.
      </p>
    </form>
  );
}
