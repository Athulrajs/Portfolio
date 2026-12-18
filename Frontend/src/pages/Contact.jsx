import { useState } from "react";
import api, { hasBackendApi } from "../api/client";

const INITIAL_FORM = { name: "", email: "", message: "" };
const CONTACT_EMAIL = "athulrajsofficial@gmail.com";

function buildMailtoUrl({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

function getErrorMessage(error) {
  const data = error?.response?.data;
  if (data && typeof data === "object") {
    const first = Object.values(data).flat()[0];
    if (typeof first === "string") return first;
  }
  return "Unable to send message right now. Please try again.";
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!hasBackendApi()) {
      const mailtoUrl = buildMailtoUrl(payload);
      window.location.href = mailtoUrl;
      setForm(INITIAL_FORM);
      setStatus({
        type: "success",
        text: "Opening your email app to send this message — or email directly at ",
        mailtoUrl,
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await api.post("/contact/", payload);
      setForm(INITIAL_FORM);
      setStatus({ type: "success", text: "Message sent! Thanks for reaching out." });
    } catch (error) {
      setStatus({ type: "error", text: getErrorMessage(error) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-2xl flex-col justify-center py-12">
      <p className="mb-3 text-base font-bold uppercase tracking-[.22em] text-lime-300">Let's talk</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Contact me<span className="text-lime-300">.</span></h1>
      <p className="mt-4 text-stone-400">Have a project in mind? Send me a message.</p>
      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <input className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm outline-none transition placeholder:text-stone-600 focus:border-lime-300/50" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm outline-none transition placeholder:text-stone-600 focus:border-lime-300/50" name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
        <textarea className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm outline-none transition placeholder:text-stone-600 focus:border-lime-300/50" name="message" rows={5} placeholder="Your message" value={form.message} onChange={handleChange} required />
        {status && (
          <p
            role="status"
            className={`rounded-2xl border px-4 py-3 text-sm ${
              status.type === "success"
                ? "border-lime-300/40 bg-lime-300/15 text-lime-500"
                : "border-red-500/35 bg-red-500/10 text-red-500"
            }`}
          >
            {status.text}
            {status.mailtoUrl && (
              <a href={status.mailtoUrl} className="underline">
                {CONTACT_EMAIL}
              </a>
            )}
          </p>
        )}
        <button
          className="rounded-full bg-lime-300 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-lime-200 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Sending..." : "Send message"} <span aria-hidden="true">+</span>
        </button>
      </form>
    </section>
  );
}
