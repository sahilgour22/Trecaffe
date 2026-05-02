import type { BookingFormData } from "./booking-schema";

export function cafeEmailHtml(data: BookingFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Nuova Prenotazione</title></head>
<body style="font-family: Georgia, serif; background:#F5EDE0; padding: 40px 20px; color:#2B1810;">
  <div style="max-width:560px; margin:0 auto; background:#fff; padding:40px; border-top:4px solid #B5532E;">
    <h1 style="font-size:24px; font-weight:400; margin-bottom:4px; color:#2B1810;">Nuova richiesta di prenotazione</h1>
    <p style="color:#A47E3B; font-size:13px; letter-spacing:0.1em; text-transform:uppercase; margin-bottom:32px;">Trecaffè — Via dei Due Macelli</p>

    <table style="width:100%; border-collapse:collapse;">
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px; width:120px;">Nome</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; font-weight:500;">${data.name}</td></tr>
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px;">Email</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7;"><a href="mailto:${data.email}" style="color:#B5532E;">${data.email}</a></td></tr>
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px;">Telefono</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7;"><a href="tel:${data.phone}" style="color:#B5532E;">${data.phone}</a></td></tr>
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px;">Persone</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7;">${data.partySize}</td></tr>
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px;">Data</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7;">${data.date}</td></tr>
      <tr><td style="padding:10px 0; border-bottom:1px solid #E8D5B7; color:#666; font-size:13px;">Orario</td><td style="padding:10px 0; border-bottom:1px solid #E8D5B7;">${data.time}</td></tr>
      ${data.note ? `<tr><td style="padding:10px 0; color:#666; font-size:13px; vertical-align:top;">Note</td><td style="padding:10px 0; color:#555;">${data.note}</td></tr>` : ""}
    </table>

    <p style="margin-top:32px; font-size:12px; color:#aaa;">Inviato dal sito trecaffe.it</p>
  </div>
</body>
</html>`;
}

export function guestEmailHtml(data: BookingFormData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Richiesta ricevuta — Trecaffè</title></head>
<body style="font-family: Georgia, serif; background:#F5EDE0; padding: 40px 20px; color:#2B1810;">
  <div style="max-width:560px; margin:0 auto; background:#fff; padding:40px; border-top:4px solid #B5532E;">
    <h1 style="font-size:24px; font-weight:400; margin-bottom:4px;">Ciao, ${data.name}!</h1>
    <p style="color:#A47E3B; font-size:13px; letter-spacing:0.1em; text-transform:uppercase; margin-bottom:24px;">Trecaffè — Roma</p>

    <p style="font-size:15px; line-height:1.7; margin-bottom:24px;">
      Abbiamo ricevuto la tua richiesta di prenotazione per <strong>${data.partySize} ${data.partySize === 1 ? "persona" : "persone"}</strong>
      il <strong>${data.date}</strong> alle <strong>${data.time}</strong>.
    </p>
    <p style="font-size:14px; color:#666; line-height:1.7; margin-bottom:32px;">
      Ti contatteremo a breve per confermare la disponibilità. Per qualsiasi necessità, puoi scriverci o chiamarci direttamente al <strong>+39 06 679 0741</strong>.
    </p>

    <div style="background:#F5EDE0; padding:20px; margin-bottom:32px;">
      <p style="margin:0; font-size:13px; color:#888; text-transform:uppercase; letter-spacing:0.1em; margin-bottom:12px;">Come raggiungerci</p>
      <p style="margin:0; font-size:14px; font-weight:500;">Via dei Due Macelli, 107</p>
      <p style="margin:4px 0 0; font-size:13px; color:#666;">00187 Roma · A due passi dalla Fontana di Trevi</p>
    </div>

    <p style="font-size:12px; color:#aaa;">© Trecaffè — trecaffe.it</p>
  </div>
</body>
</html>`;
}
