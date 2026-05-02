import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Il nome è obbligatorio"),
  email: z.string().email("Email non valida"),
  phone: z.string().min(6, "Il telefono è obbligatorio"),
  partySize: z.coerce.number().int().min(1).max(20),
  date: z.string().min(1, "La data è obbligatoria"),
  time: z.string().min(1, "L'orario è obbligatorio"),
  note: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
