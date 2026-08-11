"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl, createContactWhatsAppMessage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Veuillez indiquer votre nom (2 caractères minimum).")
    .max(80, "Nom trop long."),
  phone: z
    .string()
    .min(8, "Veuillez indiquer un numéro de téléphone valide.")
    .regex(/^[\d+\s()-]+$/, "Le numéro ne doit contenir que des chiffres."),
  subject: z
    .string()
    .min(3, "Veuillez préciser un sujet.")
    .max(100, "Sujet trop long."),
  message: z
    .string()
    .min(10, "Votre message doit contenir au moins 10 caractères.")
    .max(1000, "Message trop long (1000 caractères maximum)."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormValues) => {
    // Aucun backend n'étant prévu au périmètre (cf. cahier des charges),
    // le message est transmis directement au restaurant via WhatsApp.
    const url = buildWhatsAppUrl(createContactWhatsAppMessage(data));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl2 border border-ember-200 bg-ember-50 p-10 text-center">
        <CheckCircle2 className="h-10 w-10 text-ember-500" />
        <p className="font-display text-lg font-semibold text-anthracite-800">
          Votre message a été préparé !
        </p>
        <p className="max-w-sm text-sm text-anthracite-500">
          Une fenêtre WhatsApp s&apos;est ouverte avec votre message. Il ne vous reste plus qu&apos;à
          l&apos;envoyer pour joindre le restaurant.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Envoyer un autre message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <Field label="Nom" htmlFor="name" error={errors.name?.message}>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Votre nom"
          className={inputClass(!!errors.name)}
          {...register("name")}
        />
      </Field>

      <Field label="Téléphone" htmlFor="phone" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+237 6XX XXX XXX"
          className={inputClass(!!errors.phone)}
          {...register("phone")}
        />
      </Field>

      <Field label="Sujet" htmlFor="subject" error={errors.subject?.message}>
        <input
          id="subject"
          type="text"
          placeholder="Réservation, question sur le menu…"
          className={inputClass(!!errors.subject)}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Écrivez votre message ici…"
          className={cn(inputClass(!!errors.message), "resize-none")}
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        icon={isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        className="mt-2 w-full sm:w-auto"
      >
        {isSubmitting ? "Envoi en cours…" : "Envoyer"}
      </Button>
      <p className="text-xs text-anthracite-400">
        En cliquant sur « Envoyer », votre message sera transmis via WhatsApp au{" "}
        {process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ? "restaurant" : "Restaurant Les Délices"}.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold text-anthracite-700">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-anthracite-800 placeholder:text-anthracite-300 transition-colors focus-visible:outline-none focus-visible:ring-2",
    hasError
      ? "border-red-300 focus-visible:ring-red-200"
      : "border-anthracite-200 focus-visible:border-ember-400 focus-visible:ring-ember-200"
  );
}
