"use client";

import { useState } from "react";
import type { Lang } from "@/lib/types";
import { getDictionary } from "@/lib/dictionary";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name")?.toString() ?? "",
      email: formData.get("email")?.toString() ?? "",
      message: formData.get("message")?.toString() ?? "",
    };

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(data.error ?? dict.contact.error);
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg(dict.contact.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-foreground">
          {dict.contact.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-xl border border-border bg-background-alt px-4 py-2.5 text-foreground outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-foreground">
          {dict.contact.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-border bg-background-alt px-4 py-2.5 text-foreground outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-foreground">
          {dict.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full resize-none rounded-xl border border-border bg-background-alt px-4 py-2.5 text-foreground outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-press mt-2 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink hover:bg-accent-dark disabled:opacity-60"
      >
        {status === "sending" ? dict.contact.sending : dict.contact.send}
      </button>

      {status === "success" && (
        <p className="text-sm font-medium text-accent">{dict.contact.success}</p>
      )}
      {status === "error" && (
        <p className="text-sm font-medium text-red-400">{errorMsg}</p>
      )}
    </form>
  );
}
