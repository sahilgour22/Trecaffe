"use server";

import { Resend } from "resend";
import { bookingSchema } from "@/lib/booking-schema";
import { cafeEmailHtml, guestEmailHtml } from "@/lib/email-templates";

type ActionResult =
  | { success: true }
  | { success: false; errors: Record<string, string[]> | string };

export async function submitBooking(formData: FormData): Promise<ActionResult> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    partySize: formData.get("partySize"),
    date: formData.get("date"),
    time: formData.get("time"),
    note: formData.get("note") || undefined,
  };

  const parsed = bookingSchema.safeParse(raw);

  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const data = parsed.data;

  if (!process.env.RESEND_API_KEY || !process.env.CAFE_EMAIL) {
    console.error("Missing RESEND_API_KEY or CAFE_EMAIL env vars");
    return { success: false, errors: "Errore di configurazione del server." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    await Promise.all([
      resend.emails.send({
        from: "Trecaffè Sito <noreply@trecaffe.it>",
        to: process.env.CAFE_EMAIL,
        subject: `Nuova prenotazione: ${data.name} — ${data.date} ${data.time}`,
        html: cafeEmailHtml(data),
      }),
      resend.emails.send({
        from: "Trecaffè <noreply@trecaffe.it>",
        to: data.email,
        subject: "Richiesta di prenotazione ricevuta — Trecaffè",
        html: guestEmailHtml(data),
      }),
    ]);

    return { success: true };
  } catch (err) {
    console.error("Resend error:", err);
    return { success: false, errors: "Impossibile inviare l'email. Riprova più tardi." };
  }
}
