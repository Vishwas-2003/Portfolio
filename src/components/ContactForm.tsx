"use client";
import { useState } from "react";
import { CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

type Values = { name: string; email: string; message: string };
type Status = "idle" | "sending" | "sent" | "mail" | "error";
const empty: Values = { name: "", email: "", message: "" };

function validate(v: Values) {
  const errors: Partial<Values> = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

export function ContactForm({ to }: { to: string }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return (e.currentTarget.elements.namedItem(first) as HTMLElement).focus();
    if (new FormData(e.currentTarget).get("botcheck")) return;

    if (!endpoint) {
      const body = `${values.message}\n\n${values.name}\n${values.email}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Portfolio message from ${values.name}`)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...values, ...(accessKey && { access_key: accessKey }) }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const bind = (key: keyof Values) => ({
    id: key, name: key, value: values[key], className: "field",
    "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues({ ...values, [key]: e.target.value }),
  });
  const label = (key: keyof Values, text: string, control: React.ReactNode) => (
    <div>
      <label htmlFor={key} className="mb-1.5 block text-sm text-muted">{text}</label>
      {control}
      {errors[key] && <p id={`${key}-error`} className="mt-1 text-sm text-rose-400">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="card grid gap-4 p-6">
      {label("name", "Name", <input {...bind("name")} autoComplete="name" />)}
      {label("email", "Email", <input {...bind("email")} type="email" autoComplete="email" />)}
      {label("message", "Message", <textarea {...bind("message")} rows={5} />)}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
      <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
        {status === "sending" ? <LoaderCircle size={16} className="animate-spin" aria-hidden /> : <Send size={16} aria-hidden />}
        {status === "sending" ? "Sending…" : endpoint ? "Send message" : "Compose email"}
      </button>
      <p role="status" className="min-h-5 text-sm">
        {status === "sent" && <span className="flex gap-2 text-emerald-400"><CircleCheck size={18} aria-hidden /> Thanks, your message has been sent.</span>}
        {status === "mail" && <span className="text-muted">Your email app should open with the message filled in. If it doesn&apos;t, write to {to}.</span>}
        {status === "error" && <span className="flex gap-2 text-rose-400"><TriangleAlert size={18} aria-hidden /> The message could not be sent. Please email {to} instead.</span>}
      </p>
    </form>
  );
}
