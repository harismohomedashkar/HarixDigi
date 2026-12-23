"use client";
import { useRef, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/content";

function read(form) {
  const d = new FormData(form);
  return { name: d.get("name").trim(), email: d.get("email").trim(), message: d.get("message").trim() };
}

function emailBody({ name, email, message }) {
  const lines = ["Hello HarixDigi,", "", `Name: ${name}`];
  if (email) lines.push(`Email: ${email}`);
  lines.push("", "What I'd like to build:", message, "");
  return lines.join("\r\n");
}

function whatsappText({ name, email, message }) {
  return [
    "*New enquiry - Harix Digi*", "",
    `*Name:* ${name}`,
    email && `*Email:* ${email}`, "",
    "*What I'd like to build:*", message,
  ].filter((l) => l !== false).join("\n");
}

export default function ContactForm() {
  const ref = useRef(null);
  const [hint, setHint] = useState("");

  function go(kind) {
    if (!ref.current.reportValidity()) return;   // shows the browser's "required" messages
    const data = read(ref.current);

    if (kind === "email") {
      const url = `mailto:${site.email}?subject=${encodeURIComponent("New enquiry - Harix Digi")}&body=${encodeURIComponent(emailBody(data))}`;
      window.location.href = url;
      setHint(`Your email app should open with the message ready to send. If nothing happens, write to ${site.email}.`);
    } else {
      const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappText(data))}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setHint("WhatsApp should open with your message ready to send.");
    }
  }

  return (
    <form ref={ref} className="form" onSubmit={(e) => e.preventDefault()}>
      <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Email (optional)<input name="email" type="email" maxLength={200} autoComplete="email" /></label>
      <label>Message<textarea name="message" rows={6} required maxLength={1500} /></label>

      <div className="form-actions">
        <button type="button" className="btn" onClick={() => go("email")}>
          <Mail size={16} aria-hidden="true" /> Send by email
        </button>
        <button type="button" className="btn whatsapp" onClick={() => go("whatsapp")}>
          <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
        </button>
      </div>
      {hint && <p role="status" className="notice">{hint}</p>}
    </form>
  );
}