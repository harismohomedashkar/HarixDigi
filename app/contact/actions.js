"use server";

export async function sendMessage(_previous, formData) {
  const field = (k) => String(formData.get(k) ?? "").trim();
  const values = { name: field("name"), email: field("email"), message: field("message") };
  const fail = (error) => ({ ok: false, error, values });

  if (field("website")) return fail("Your message could not be sent."); // spam trap
  if (!values.name || !values.message || !/^\S+@\S+\.\S+$/.test(values.email))
    return fail("Please enter your name, a valid email and a message.");
  if (values.name.length > 100 || values.email.length > 200 || values.message.length > 5000)
    return fail("That message is too long.");

  // Set CONTACT_WEBHOOK_URL to a URL that accepts a JSON POST (Zapier, Make, your own API).
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return fail("The form isn't connected yet. Please email us instead.");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook returned ${res.status}`);
  } catch (e) {
    console.error(e);
    return fail("Something went wrong. Please email us instead.");
  }
  return { ok: true };
}
