import { useMemo, useRef, useState } from "react";
import { AlertCircle, Check, Mail, MessageCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { getContent, type Lang } from "@/i18n";
import {
  buildBookingMessage,
  buildContactMessage,
  buildCustomMessage,
  mailtoUrl,
  openWhatsApp,
  whatsappUrl,
  type BookingPayload,
  type ContactPayload,
  type CustomPayload,
} from "@/lib/whatsapp";

type Errors = Record<string, string>;

/* ------------------------------------------------------------------ */
/* Field primitives                                                    */
/* ------------------------------------------------------------------ */

const fieldBase =
  "w-full rounded-lg border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-navy/30 focus:border-azul focus:ring-2 focus:ring-azul/15";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean | undefined;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-navy/70"
    >
      {children}
      {required ? <span className="ml-0.5 text-destructive">*</span> : null}
    </label>
  );
}

function ErrorText({ children }: { children?: string | undefined }) {
  if (!children) return null;
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-destructive">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
      {children}
    </p>
  );
}

function Text({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  placeholder,
  min,
  autoComplete,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  required?: boolean | undefined;
  type?: string | undefined;
  placeholder?: string | undefined;
  min?: string | undefined;
  autoComplete?: string | undefined;
  hint?: string | undefined;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        min={min}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldBase, error && "border-destructive/70 focus:border-destructive")}
      />
      {hint ? <p className="mt-1.5 text-[0.72rem] text-muted-foreground">{hint}</p> : null}
      <div id={`${id}-error`}>
        <ErrorText>{error}</ErrorText>
      </div>
    </div>
  );
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
  error,
  required,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  error?: string | undefined;
  required?: boolean | undefined;
  placeholder?: string | undefined;
}) {
  return (
    <div>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      <select
        id={id}
        name={id}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldBase, "appearance-none", error && "border-destructive/70")}
      >
        <option value="">{placeholder ?? "—"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div id={`${id}-error`}>
        <ErrorText>{error}</ErrorText>
      </div>
    </div>
  );
}

function TextArea({
  id,
  label,
  value,
  onChange,
  error,
  rows = 4,
  placeholder,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  rows?: number | undefined;
  placeholder?: string | undefined;
  hint?: string | undefined;
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn(fieldBase, "resize-y", error && "border-destructive/70")}
      />
      {hint ? <p className="mt-1.5 text-[0.72rem] text-muted-foreground">{hint}</p> : null}
      <div id={`${id}-error`}>
        <ErrorText>{error}</ErrorText>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Validation helpers                                                  */
/* ------------------------------------------------------------------ */

const emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const digits = (value: string) => value.replace(/\D/g, "");

const todayIso = () => new Date().toISOString().slice(0, 10);

/* ------------------------------------------------------------------ */
/* Success panel                                                       */
/* ------------------------------------------------------------------ */

function SuccessPanel({
  title,
  body,
  message,
  lang,
  onReset,
}: {
  title: string;
  body: string;
  message: string;
  lang: Lang;
  onReset: () => void;
}) {
  const d = getContent(lang);
  return (
    <div className="rounded-2xl border border-azul/20 bg-mist p-6 md:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="font-display text-2xl text-navy">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{body}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-white"
        >
          <MessageCircle className="h-4 w-4" />
          {d.forms.whatsapp.fallbackWhatsapp}
        </a>
        <a
          href={mailtoUrl(message.split("\n")[0] ?? site.brand, message)}
          className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-navy"
        >
          <Mail className="h-4 w-4" />
          {d.forms.whatsapp.fallbackEmail}
        </a>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 text-[0.75rem] font-medium text-azul underline underline-offset-4"
      >
        {d.common.backHome}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shared submit bookkeeping                                           */
/* ------------------------------------------------------------------ */

function useSubmitGuard() {
  const mounted = useRef(Date.now());
  const [honeypot, setHoneypot] = useState("");

  const isSpam = () =>
    honeypot.trim().length > 0 || Date.now() - mounted.current < 1500;

  return { honeypot, setHoneypot, isSpam };
}

const honeypotField = (
  value: string,
  onChange: (value: string) => void,
) => (
  <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
    <label htmlFor="website-url">Website</label>
    <input
      id="website-url"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </div>
);

const submitClass =
  "inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-azul disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto";

/* ------------------------------------------------------------------ */
/* Booking form                                                       */
/* ------------------------------------------------------------------ */

const emptyBooking: BookingPayload = {
  tour: "",
  tourLabel: "",
  date: "",
  time: "",
  passengers: "2",
  language: "",
  name: "",
  email: "",
  phone: "",
  pickup: "",
  pickupLabel: "",
  pickupLocation: "",
  notes: "",
};

export function BookingForm({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [form, setForm] = useState<BookingPayload>(emptyBooking);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const guard = useSubmitGuard();

  const set = <K extends keyof BookingPayload>(key: K, value: BookingPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const tourOptions = useMemo(
    () => d.forms.options.tours.map((t) => ({ value: t.value, label: t.label })),
    [d],
  );
  const languageOptions = useMemo(
    () => d.forms.options.languages.map((l) => ({ value: l, label: l })),
    [d],
  );
  const passengerOptions = useMemo(
    () =>
      Array.from({ length: site.capacity }, (_, index) => {
        const value = String(index + 1);
        return { value, label: value };
      }),
    [],
  );

  const validate = (): Errors => {
    const v = d.forms.validation;
    const next: Errors = {};
    if (!form.tour) next["tour"] = v.tour;
    if (!form.date) next["date"] = v.date;
    else if (form.date < todayIso()) next["date"] = v.datePast;
    if (!form.time) next["time"] = v.time;
    else if (form.time < "08:00" || form.time > "18:00") next["time"] = v.time;
    if (!form.passengers) next["passengers"] = v.passengers;
    if (!form.language) next["language"] = v.required;
    if (form.name.trim().length < 2) next["name"] = v.name;
    if (!emailRe.test(form.email.trim())) next["email"] = v.email;
    if (digits(form.phone).length < 9) next["phone"] = v.phone;
    if (!form.pickup) next["pickup"] = v.required;
    if (form.pickup === "yes" && form.pickupLocation.trim().length < 3) {
      next["pickupLocation"] = v.pickupLocation;
    }
    return next;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (guard.isSpam()) {
      setErrors({ spam: d.forms.validation.spam });
      return;
    }
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const first = document.getElementById(Object.keys(found)[0] as string);
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      first?.focus?.();
      return;
    }

    setSending(true);
    const tourLabel =
      d.forms.options.tours.find((t) => t.value === form.tour)?.label ?? form.tour;
    const pickupLabel =
      form.pickup === "yes" ? d.forms.fields.pickupYes : d.forms.fields.pickupNo;
    const text = buildBookingMessage(d, { ...form, tourLabel, pickupLabel });
    openWhatsApp(text);
    setMessage(text);
    setSubmitted(true);
    setSending(false);
  };

  if (submitted) {
    return (
      <SuccessPanel
        title={d.booking.form.successTitle}
        body={d.booking.form.successBody}
        message={message}
        lang={lang}
        onReset={() => {
          setSubmitted(false);
          setForm(emptyBooking);
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {honeypotField(guard.honeypot, guard.setHoneypot)}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Select
            id="tour"
            label={d.forms.fields.tour}
            required
            value={form.tour}
            onChange={(value) => set("tour", value)}
            options={tourOptions}
            placeholder={d.forms.fields.tourPlaceholder}
            error={errors["tour"]}
          />
        </div>

        <Text
          id="date"
          type="date"
          label={d.forms.fields.date}
          required
          min={todayIso()}
          value={form.date}
          onChange={(value) => set("date", value)}
          error={errors["date"]}
        />
        <Text
          id="time"
          type="time"
          label={d.forms.fields.time}
          required
          value={form.time}
          onChange={(value) => set("time", value)}
          error={errors["time"]}
        />

        <Select
          id="passengers"
          label={d.forms.fields.passengers}
          required
          value={form.passengers}
          onChange={(value) => set("passengers", value)}
          options={passengerOptions}
          error={errors["passengers"]}
        />
        <Select
          id="language"
          label={d.forms.fields.language}
          required
          value={form.language}
          onChange={(value) => set("language", value)}
          options={languageOptions}
          error={errors["language"]}
        />

        <Text
          id="name"
          label={d.forms.fields.name}
          required
          autoComplete="name"
          value={form.name}
          onChange={(value) => set("name", value)}
          error={errors["name"]}
        />
        <Text
          id="email"
          type="email"
          label={d.forms.fields.email}
          required
          autoComplete="email"
          value={form.email}
          onChange={(value) => set("email", value)}
          error={errors["email"]}
        />

        <Text
          id="phone"
          type="tel"
          label={d.forms.fields.phone}
          required
          autoComplete="tel"
          value={form.phone}
          onChange={(value) => set("phone", value)}
          error={errors["phone"]}
        />

        <Select
          id="pickup"
          label={d.forms.fields.pickup}
          required
          value={form.pickup}
          onChange={(value) => set("pickup", value)}
          options={[
            { value: "yes", label: d.forms.fields.pickupYes },
            { value: "no", label: d.forms.fields.pickupNo },
          ]}
          placeholder={d.forms.fields.pickupPlaceholder}
          error={errors["pickup"]}
        />

        {form.pickup === "yes" ? (
          <div className="sm:col-span-2">
            <Text
              id="pickupLocation"
              label={d.forms.fields.pickupLocation}
              value={form.pickupLocation}
              onChange={(value) => set("pickupLocation", value)}
              error={errors["pickupLocation"]}
              hint={d.forms.fields.pickupLocationHint}
            />
          </div>
        ) : null}

        <div className="sm:col-span-2">
          <TextArea
            id="notes"
            label={d.forms.fields.notes}
            rows={3}
            value={form.notes}
            placeholder={d.forms.fields.notesPlaceholder}
            onChange={(value) => set("notes", value)}
          />
        </div>
      </div>

      {errors["spam"] ? <ErrorText>{errors["spam"]}</ErrorText> : null}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={submitClass} disabled={sending}>
          {sending ? d.booking.form.sending : d.booking.form.submit}
        </button>
        <p className="text-[0.75rem] leading-relaxed text-muted-foreground">
          {d.booking.form.orWrite}:{" "}
          <a href={site.phoneHref} className="text-azul underline underline-offset-2">
            {site.phoneDisplay}
          </a>{" "}
          ·{" "}
          <a href={`mailto:${site.email}`} className="text-azul underline underline-offset-2">
            {site.email}
          </a>
        </p>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Custom experience form                                              */
/* ------------------------------------------------------------------ */

const emptyCustom: CustomPayload = {
  name: "",
  email: "",
  phone: "",
  date: "",
  duration: "",
  passengers: "2",
  language: "",
  places: "",
  notes: "",
};

export function CustomForm({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [form, setForm] = useState<CustomPayload>(emptyCustom);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const guard = useSubmitGuard();

  const set = <K extends keyof CustomPayload>(key: K, value: CustomPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (guard.isSpam()) {
      setErrors({ spam: d.forms.validation.spam });
      return;
    }
    const v = d.forms.validation;
    const next: Errors = {};
    if (form.name.trim().length < 2) next["name"] = v.name;
    if (!emailRe.test(form.email.trim())) next["email"] = v.email;
    if (digits(form.phone).length < 9) next["phone"] = v.phone;
    if (form.date && form.date < todayIso()) next["date"] = v.datePast;
    if (!form.places.trim() && !form.notes.trim()) next["places"] = v.required;
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    const text = buildCustomMessage(d, form);
    openWhatsApp(text);
    setMessage(text);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SuccessPanel
        title={d.booking.form.successTitle}
        body={d.booking.form.successBody}
        message={message}
        lang={lang}
        onReset={() => {
          setSubmitted(false);
          setForm(emptyCustom);
        }}
      />
    );
  }

  const passengerOptions = Array.from({ length: site.capacity }, (_, index) => {
    const value = String(index + 1);
    return { value, label: value };
  });

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {honeypotField(guard.honeypot, guard.setHoneypot)}
      <div className="grid gap-5 sm:grid-cols-2">
        <Text
          id="c-name"
          label={d.forms.fields.name}
          required
          autoComplete="name"
          value={form.name}
          onChange={(value) => set("name", value)}
          error={errors["name"]}
        />
        <Text
          id="c-email"
          type="email"
          label={d.forms.fields.email}
          required
          autoComplete="email"
          value={form.email}
          onChange={(value) => set("email", value)}
          error={errors["email"]}
        />
        <Text
          id="c-phone"
          type="tel"
          label={d.forms.fields.phone}
          required
          autoComplete="tel"
          value={form.phone}
          onChange={(value) => set("phone", value)}
          error={errors["phone"]}
        />
        <Text
          id="c-date"
          type="date"
          label={d.forms.fields.date}
          min={todayIso()}
          value={form.date}
          onChange={(value) => set("date", value)}
          error={errors["date"]}
        />
        <Text
          id="c-duration"
          label={d.forms.fields.duration}
          value={form.duration}
          onChange={(value) => set("duration", value)}
        />
        <Select
          id="c-passengers"
          label={d.forms.fields.passengers}
          value={form.passengers}
          onChange={(value) => set("passengers", value)}
          options={passengerOptions}
        />
        <Select
          id="c-language"
          label={d.forms.fields.language}
          value={form.language}
          onChange={(value) => set("language", value)}
          options={d.forms.options.languages.map((l) => ({ value: l, label: l }))}
        />
        <div className="sm:col-span-2">
          <Text
            id="c-places"
            label={d.forms.fields.places}
            value={form.places}
            onChange={(value) => set("places", value)}
            error={errors["places"]}
          />
        </div>
        <div className="sm:col-span-2">
          <TextArea
            id="c-notes"
            label={d.forms.fields.notes}
            rows={3}
            value={form.notes}
            placeholder={d.forms.fields.notesPlaceholder}
            onChange={(value) => set("notes", value)}
          />
        </div>
      </div>

      {errors["spam"] ? <ErrorText>{errors["spam"]}</ErrorText> : null}

      <button type="submit" className={cn(submitClass, "mt-7")}>
        {d.tours.custom.cta}
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Contact form                                                       */
/* ------------------------------------------------------------------ */

const emptyContact: ContactPayload = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactForm({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [form, setForm] = useState<ContactPayload>(emptyContact);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const guard = useSubmitGuard();

  const set = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key as string];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (guard.isSpam()) {
      setErrors({ spam: d.forms.validation.spam });
      return;
    }
    const v = d.forms.validation;
    const next: Errors = {};
    if (form.name.trim().length < 2) next["name"] = v.name;
    if (!emailRe.test(form.email.trim())) next["email"] = v.email;
    if (form.message.trim().length < 10) next["message"] = v.message;
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    const text = buildContactMessage(d, form);
    openWhatsApp(text);
    setMessage(text);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SuccessPanel
        title={d.contact.form.successTitle}
        body={d.contact.form.successBody}
        message={message}
        lang={lang}
        onReset={() => {
          setSubmitted(false);
          setForm(emptyContact);
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative">
      {honeypotField(guard.honeypot, guard.setHoneypot)}
      <div className="grid gap-5 sm:grid-cols-2">
        <Text
          id="k-name"
          label={d.forms.fields.name}
          required
          autoComplete="name"
          value={form.name}
          onChange={(value) => set("name", value)}
          error={errors["name"]}
        />
        <Text
          id="k-email"
          type="email"
          label={d.forms.fields.email}
          required
          autoComplete="email"
          value={form.email}
          onChange={(value) => set("email", value)}
          error={errors["email"]}
        />
        <Text
          id="k-phone"
          type="tel"
          label={d.forms.fields.phone}
          autoComplete="tel"
          value={form.phone}
          onChange={(value) => set("phone", value)}
        />
        <Text
          id="k-subject"
          label={d.forms.fields.subject}
          value={form.subject}
          onChange={(value) => set("subject", value)}
        />
        <div className="sm:col-span-2">
          <TextArea
            id="k-message"
            label={d.forms.fields.message}
            rows={5}
            value={form.message}
            placeholder={d.forms.fields.messagePlaceholder}
            onChange={(value) => set("message", value)}
            error={errors["message"]}
          />
        </div>
      </div>

      {errors["spam"] ? <ErrorText>{errors["spam"]}</ErrorText> : null}

      <button type="submit" className={cn(submitClass, "mt-7")}>
        {d.contact.form.submit}
      </button>
    </form>
  );
}
