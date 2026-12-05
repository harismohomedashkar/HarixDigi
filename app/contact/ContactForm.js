"use client";
import { useActionState } from "react";
import { sendMessage } from "./actions";

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, {});
  if (state.ok) return <p role="status" className="notice">Thanks, your message has been sent.</p>;
  const v = state.values ?? {};
  return (
    <form action={action} className="form">
      <label>Name<input name="name" required maxLength={100} autoComplete="name" defaultValue={v.name} /></label>
      <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v.email} /></label>
      <label>Message<textarea name="message" rows={6} required maxLength={5000} defaultValue={v.message} /></label>
      <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.error && <p role="alert" className="notice error">{state.error}</p>}
      <button className="btn" disabled={pending}>{pending ? "Sending…" : "Send message"}</button>
    </form>
  );
}
