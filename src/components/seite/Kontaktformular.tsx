"use client";

import Link from "next/link";
import { useState } from "react";
import { kontakt } from "@/lib/inhalte";
import { texte, zu, type Sprache } from "@/lib/texte";

// Versand über Web3Forms (statisches Hosting, kein eigener Server).
// Der Zugangsschlüssel ist öffentlich gedacht und kommt aus NEXT_PUBLIC_WEB3FORMS_KEY.
const SCHLUESSEL = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Zustand = "bereit" | "sendet" | "gesendet" | "fehler";

const feld = "flex flex-col gap-[6px] text-[14px] font-bold";
const eingabe =
  "box-border w-full rounded-[12px] border-[1.5px] border-espresso bg-weiss px-[14px] py-3 text-[16px] font-normal text-espresso";

export function Kontaktformular({ sprache = "en" }: { sprache?: Sprache }) {
  const t = texte[sprache].form;
  const [zustand, setZustand] = useState<Zustand>("bereit");

  async function senden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const daten = new FormData(form);
    if (daten.get("botcheck")) return; // Honeypot: Bots füllen das versteckte Feld
    if (!SCHLUESSEL) {
      setZustand("fehler");
      return;
    }
    daten.delete("botcheck");
    daten.delete("privacy");
    daten.append("access_key", SCHLUESSEL);
    daten.append("subject", `${t.betreff} ${daten.get("name") || t.jemand}`);
    daten.append("from_name", "ugc by Luca Toriello");
    setZustand("sendet");
    try {
      // Als Formulardaten senden (kein JSON): so braucht der Browser keine Vorab-Anfrage,
      // die der Schutz des Dienstes sonst abweisen kann.
      const antwort = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: daten,
      });
      const ergebnis = (await antwort.json()) as { success?: boolean };
      if (!antwort.ok || !ergebnis.success) throw new Error("not sent");
      form.reset();
      setZustand("gesendet");
    } catch {
      setZustand("fehler");
    }
  }

  if (zustand === "gesendet") {
    return (
      <div role="status" className="karte flex flex-col items-start gap-4 rounded-[26px] bg-weiss p-8 text-espresso">
        <span className="notiz inline-block -rotate-2 text-[34px]">{t.danke}</span>
        <p className="m-0">{t.unterwegs}</p>
        <button type="button" className="pill titel cursor-pointer border-[1.5px] border-espresso text-[18px]" onClick={() => setZustand("bereit")}>
          {t.nochEine}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={senden} className="karte flex flex-col gap-4 rounded-[26px] bg-weiss p-6 text-espresso min-[480px]:p-8">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
        <label className={feld}>
          {t.name}
          <input className={eingabe} type="text" name="name" autoComplete="name" required />
        </label>
        <label className={feld}>
          {t.email}
          <input className={eingabe} type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label className={feld}>
        {t.marke}
        <input className={eingabe} type="text" name="brand" autoComplete="organization" />
      </label>
      <label className={feld}>
        {t.was}
        <select className={eingabe} name="type" defaultValue={t.optionen[0]}>
          {t.optionen.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className={feld}>
        {t.nachricht}
        <textarea className={eingabe} name="message" rows={4} required />
      </label>
      {/* Honeypot gegen Spam: für Menschen unsichtbar */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {t.leer}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-3 text-[14px]">
        <input type="checkbox" name="privacy" required className="mt-[3px] h-5 w-5 flex-none accent-espresso" />
        <span>
          {t.einverstanden}{" "}
          <Link href={zu(sprache, "/datenschutz/")} className="underline">
            {t.datenschutz}
          </Link>
          .
        </span>
      </label>
      <button
        type="submit"
        disabled={zustand === "sendet"}
        className="titel min-h-[52px] cursor-pointer rounded-full border-0 bg-knopf text-[20px] text-espresso disabled:cursor-wait disabled:opacity-70"
      >
        {zustand === "sendet" ? t.sendet : t.senden}
      </button>
      {zustand === "fehler" ? (
        <p role="alert" className="m-0 rounded-[12px] bg-butter px-4 py-3 text-[14px]">
          <strong>{t.fehlerFett}</strong> {t.fehlerText}{" "}
          <a className="underline" href={`mailto:${kontakt.email}`}>
            {kontakt.email}
          </a>{" "}
          {t.fehlerOder}{" "}
          <a className="underline" href={kontakt.whatsappLink} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
