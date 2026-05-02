"use client";

import { useState, useActionState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Minus, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/lib/actions/booking";
import { generateTimeSlots } from "@/lib/utils";
import { cn } from "@/lib/utils";

const TIME_SLOTS = generateTimeSlots(9, 20);

interface Props {
  open: boolean;
  onClose: () => void;
}

type State = { success?: boolean; errors?: Record<string, string[]> | string } | null;

async function formAction(_prev: State, formData: FormData): Promise<State> {
  return submitBooking(formData);
}

export default function ReservationModal({ open, onClose }: Props) {
  const t = useTranslations("reservation.form");
  const tRes = useTranslations("reservation");
  const [partySize, setPartySize] = useState(2);
  const [state, action, isPending] = useActionState(formAction, null);

  // Stop Lenis smooth scroll when modal is open so the page doesn't scroll
  useEffect(() => {
    if (open) {
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
    }
    return () => {
      window.__lenis?.start();
    };
  }, [open]);

  const fieldError = (field: string): string | undefined => {
    if (state && !state.success && state.errors && typeof state.errors === "object") {
      const errs = state.errors as Record<string, string[]>;
      return errs[field]?.[0];
    }
    return undefined;
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-lenis-prevent>
        <DialogHeader>
          <DialogTitle>{tRes("modal_title")}</DialogTitle>
          <DialogDescription>{tRes("modal_subtitle")}</DialogDescription>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {state?.success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-6 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
              >
                <CheckCircle2 className="w-16 h-16 text-terracotta" strokeWidth={1.5} />
              </motion.div>
              <div>
                <h3 className="font-display text-2xl font-medium text-espresso italic mb-2">
                  {t("success_title")}
                </h3>
                <p className="font-body text-sm text-espresso/60 leading-relaxed">
                  {t("success_body")}
                </p>
              </div>
              <Button onClick={onClose} className="mt-2">
                Chiudi
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              action={action}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col gap-5 mt-2"
            >
              {typeof state?.errors === "string" && (
                <p className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-sm">
                  {state.errors}
                </p>
              )}

              {/* Name */}
              <Field label={t("name")} error={fieldError("name")}>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  className={inputClass(!!fieldError("name"))}
                  placeholder="Mario Rossi"
                />
              </Field>

              {/* Email */}
              <Field label={t("email")} error={fieldError("email")}>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={inputClass(!!fieldError("email"))}
                  placeholder="mario@example.com"
                />
              </Field>

              {/* Phone */}
              <Field label={t("phone")} error={fieldError("phone")}>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  className={inputClass(!!fieldError("phone"))}
                  placeholder="+39 06 000 0000"
                />
              </Field>

              {/* Party size */}
              <Field label={t("party")}>
                <input type="hidden" name="partySize" value={partySize} />
                <div className="flex items-center gap-4 h-11 border border-espresso/20 px-4">
                  <button
                    type="button"
                    onClick={() => setPartySize((n) => Math.max(1, n - 1))}
                    className="text-espresso/60 hover:text-espresso transition-colors"
                    aria-label="Decrease party size"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-body text-sm tabular-nums w-6 text-center">{partySize}</span>
                  <button
                    type="button"
                    onClick={() => setPartySize((n) => Math.min(20, n + 1))}
                    className="text-espresso/60 hover:text-espresso transition-colors"
                    aria-label="Increase party size"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </Field>

              {/* Date + Time */}
              <div className="grid grid-cols-2 gap-4">
                <Field label={t("date")} error={fieldError("date")}>
                  <input
                    name="date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className={inputClass(!!fieldError("date"))}
                  />
                </Field>
                <Field label={t("time")} error={fieldError("time")}>
                  <select name="time" className={inputClass(!!fieldError("time"))}>
                    <option value="">— Scegli —</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </Field>
              </div>

              {/* Note */}
              <Field label={t("note")}>
                <textarea
                  name="note"
                  rows={3}
                  placeholder={t("note_placeholder")}
                  className="w-full border border-espresso/20 bg-transparent px-4 py-3 font-body text-sm text-espresso placeholder:text-espresso/30 focus:outline-none focus:ring-2 focus:ring-terracotta/40 resize-none"
                />
              </Field>

              <Button
                type="submit"
                disabled={isPending}
                size="lg"
                className="w-full mt-2"
              >
                {isPending ? t("submitting") : t("submit")}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-body text-xs tracking-wide text-espresso/60 uppercase">
        {label}
      </label>
      {children}
      {error && (
        <p className="font-body text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "h-11 w-full border bg-transparent px-4 font-body text-sm text-espresso placeholder:text-espresso/30 focus:outline-none focus:ring-2 focus:ring-terracotta/40 transition-colors",
    hasError ? "border-red-400" : "border-espresso/20"
  );
}
