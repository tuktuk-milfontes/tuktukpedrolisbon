import { site } from "./site";
import type { Content } from "@/i18n";

/** Data collected by the booking request form. */
export type BookingPayload = {
  tour: string;
  tourLabel: string;
  date: string;
  time: string;
  passengers: string;
  language: string;
  name: string;
  email: string;
  phone: string;
  pickup: string;
  pickupLabel: string;
  pickupLocation: string;
  notes: string;
};

/** Data collected by the custom experience form. */
export type CustomPayload = {
  name: string;
  email: string;
  phone: string;
  date: string;
  duration: string;
  passengers: string;
  language: string;
  places: string;
  notes: string;
};

/** Data collected by the contact form. */
export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const line = (label: string, value: string): string =>
  value && value.trim() ? `${label}: ${value.trim()}` : "";

const compact = (lines: string[]): string =>
  lines.filter((l) => l.length > 0).join("\n");

export const buildBookingMessage = (d: Content, p: BookingPayload): string =>
  compact([
    d.forms.whatsapp.bookingHeader,
    "",
    line(d.forms.fields.tour, p.tourLabel),
    line(d.forms.fields.date, p.date),
    line(d.forms.fields.time, p.time),
    line(d.forms.fields.passengers, p.passengers),
    line(d.forms.fields.language, p.language),
    line(d.forms.fields.name, p.name),
    line(d.forms.fields.email, p.email),
    line(d.forms.fields.phone, p.phone),
    line(d.forms.fields.pickup, p.pickupLabel),
    line(d.forms.fields.pickupLocation, p.pickupLocation),
    line(d.forms.fields.notes, p.notes),
  ]);

export const buildCustomMessage = (d: Content, p: CustomPayload): string =>
  compact([
    d.forms.whatsapp.customHeader,
    "",
    line(d.forms.fields.name, p.name),
    line(d.forms.fields.email, p.email),
    line(d.forms.fields.phone, p.phone),
    line(d.forms.fields.date, p.date),
    line(d.forms.fields.duration, p.duration),
    line(d.forms.fields.passengers, p.passengers),
    line(d.forms.fields.language, p.language),
    line(d.forms.fields.places, p.places),
    line(d.forms.fields.notes, p.notes),
  ]);

export const buildContactMessage = (d: Content, p: ContactPayload): string =>
  compact([
    d.forms.whatsapp.contactHeader,
    "",
    line(d.forms.fields.name, p.name),
    line(d.forms.fields.email, p.email),
    line(d.forms.fields.phone, p.phone),
    line(d.forms.fields.subject, p.subject),
    "",
    p.message.trim(),
  ]);

/** WhatsApp deep link with the message pre-filled. */
export const whatsappUrl = (text: string): string =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** mailto: link used as the fallback when a popup is blocked. */
export const mailtoUrl = (subject: string, body: string): string =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Opens WhatsApp in a new tab. Returns false when the browser blocks the popup,
 * so the caller can offer the direct links instead of pretending it worked.
 */
export const openWhatsApp = (text: string): boolean => {
  if (typeof window === "undefined") return false;
  const win = window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  return Boolean(win);
};
