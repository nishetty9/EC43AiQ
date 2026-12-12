import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

type Fields = { name: string; company: string; email: string; message: string };
type FieldErrors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Fields = { name: "", company: "", email: "", message: "" };

const inputClass =
  "w-full rounded-md border bg-background/60 px-4 py-3 text-white placeholder:text-muted-foreground/50 " +
  "transition-colors focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 " +
  "disabled:opacity-60";

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  // Honeypot (hidden from people, tempting to bots)
  const [website, setWebsite] = useState("");

  const update = (key: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  function validate(): FieldErrors {
    const er: FieldErrors = {};
    if (!fields.name.trim()) er.name = "Please enter your name.";
    if (!fields.company.trim()) er.company = "Please enter your company name.";
    if (!fields.email.trim()) er.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) er.email = "Please enter a valid email address.";
    return er;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      // Move focus to the first invalid field
      const first = Object.keys(er)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || "Sorry, your message could not be sent. Please try again later.");
      }
      setStatus("success");
      setFields(EMPTY);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-xl border border-brand-lime/30 bg-brand-lime/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand-lime mb-4" aria-hidden="true" />
        <h3 className="text-xl font-semibold text-white mb-6">Thank you, we've received your details.</h3>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="font-mono text-sm text-primary hover:text-primary/80 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  const field = (key: keyof Fields, label: string, props: Record<string, string> = {}) => (
    <div>
      <label htmlFor={`contact-${key}`} className="block text-sm font-medium text-white mb-2">
        {label} <span className="text-primary" aria-hidden="true">*</span>
      </label>
      <input
        id={`contact-${key}`}
        name={key}
        value={fields[key]}
        onChange={update(key)}
        disabled={sending}
        required
        aria-required="true"
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `contact-${key}-error` : undefined}
        className={`${inputClass} ${errors[key] ? "border-red-400/70" : "border-white/10"}`}
        {...props}
      />
      {errors[key] && (
        <p id={`contact-${key}-error`} className="mt-2 text-sm text-red-300">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-xl border border-white/10 bg-card/60 p-6 md:p-8 text-left space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field("name", "Name", { autoComplete: "name", maxLength: "100" })}
        {field("company", "Company", { autoComplete: "organization", maxLength: "150" })}
      </div>
      {field("email", "Email address", { type: "email", autoComplete: "email", inputMode: "email", maxLength: "254" })}

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-2">
          Message <span className="text-muted-foreground font-normal">(optional)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          maxLength={5000}
          value={fields.message}
          onChange={update("message")}
          disabled={sending}
          className={`${inputClass} border-white/10 resize-y`}
        />
      </div>

      {/* Honeypot: visually hidden and skipped by keyboard / screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div aria-live="polite">
        {status === "error" && serverError && (
          <p className="flex items-start gap-2 rounded-md border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
            {serverError}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
        <p className="text-xs text-muted-foreground">
          <span className="text-primary" aria-hidden="true">*</span> Required fields
        </p>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-mono text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-70 disabled:cursor-wait"
        >
          {sending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
