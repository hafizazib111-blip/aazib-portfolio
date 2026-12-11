"use client";

import { useState, type FormEvent } from "react";
import { MagneticButton } from "@/components/magnetic";
import { site } from "@/content/site";

type FormStatus = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  if (!key) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const message = String(values.get("message") ?? "").trim();
    const nextErrors = {
      name: name ? "" : site.labels.required,
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? ""
        : email
          ? site.labels.invalidEmail
          : site.labels.required,
      message: message ? "" : site.labels.required,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    if (String(values.get("botcheck") ?? "")) return;

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          name,
          email,
          message,
          botcheck: values.get("botcheck"),
        }),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <label>
        {site.labels.formName}
        <input autoComplete="name" name="name" required />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>
      <label>
        {site.labels.formEmail}
        <input autoComplete="email" name="email" required type="email" />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>
      <label>
        {site.labels.formMessage}
        <textarea name="message" required rows={5} />
        {errors.message && <span className="field-error">{errors.message}</span>}
      </label>
      <input
        aria-hidden="true"
        autoComplete="off"
        className="honeypot"
        name="botcheck"
        tabIndex={-1}
        type="checkbox"
      />
      <MagneticButton className="button" disabled={status === "sending"}>
        {status === "sending" ? site.labels.sending : site.labels.sendMessage}
      </MagneticButton>
      <p aria-live="polite" className="form-status">
        {status === "success" ? site.labels.sent : ""}
        {status === "error" ? site.labels.sendFailed : ""}
      </p>
    </form>
  );
}
