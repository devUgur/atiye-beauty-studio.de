"use client";

import { type FormEvent, useId, useRef, useState } from "react";

import { BodyMap } from "@/src/components/BodyMap";
import { type Group, regions, type Zone, type ZoneId, zones } from "@/src/content/studio";
import { listed, quote } from "@/src/lib/price";

type Field = "name" | "contact";
const GROUPS: readonly { id: Group; name: string }[] = [
  { id: "frauen", name: "Für Frauen" },
  { id: "maenner", name: "Für Männer" },
];
const all: readonly Zone[] = zones;
const euro = (price: number, from?: boolean) => `${from ? "ab " : ""}${price} €`;

/** A phone number or an e-mail address; loose on purpose, a person reads it. */
const reachable = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) || /^[+\d][\d\s/()-]{5,}$/.test(text);

/** Choosing zones, what they cost together, and the request for a consultation. Nothing is sent in this demo. */
export function Planner() {
  const id = useId();
  const [group, setGroup] = useState<Group>("frauen");
  const [chosen, setChosen] = useState<ReadonlySet<ZoneId>>(new Set());
  const [pointed, setPointed] = useState<ZoneId | null>(null);
  const [person, setPerson] = useState({ name: "", contact: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const price = quote(chosen, group);
  const names = all.filter((zone) => chosen.has(zone.id as ZoneId)).map((zone) => zone.name);
  const saved = price.single - price.total;
  const included = new Set<string>(price.extra.map((zone) => zone.id));
  const pointedZone = all.find((zone) => zone.id === pointed);

  function change(next: ReadonlySet<ZoneId>) {
    setChosen(next);
    setDone(false);
  }
  function toggle(zone: ZoneId) {
    const next = new Set(chosen);
    if (!next.delete(zone)) next.add(zone);
    change(next);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Partial<Record<Field, string>> = {};
    if (person.name.trim().length < 2) found.name = "Bitte tragen Sie Ihren Namen ein.";
    if (!reachable(person.contact.trim())) found.contact = "Bitte tragen Sie eine Telefonnummer oder E-Mail-Adresse ein.";
    setErrors(found);
    const first = (["name", "contact"] as const).find((key) => found[key]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setDone(true);
  }

  const field = (key: Field, label: string, autoComplete?: string) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="font-semibold">
        {label}
      </label>
      <input
        id={`${id}-${key}`}
        name={key}
        type="text"
        autoComplete={autoComplete}
        required
        value={person[key]}
        onChange={(event) => {
          setPerson({ ...person, [key]: event.target.value });
          setErrors({ ...errors, [key]: undefined });
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${id}-${key}-error` : undefined}
        className="mt-2 block min-h-13 w-full rounded-xl border-2 border-ink bg-white px-4 text-lg aria-[invalid=true]:border-alert"
      />
      {errors[key] ? (
        <p id={`${id}-${key}-error`} className="mt-2 font-medium text-alert">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <>
      {/* The bar at the foot of a phone stays for the figure and the list, and ends where the request begins. */}
      <div>
        <section className="bg-lilac">
          <div className="mx-auto max-w-6xl px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-10">
            <h1 className="max-w-3xl text-[clamp(2.75rem,8vw,5.5rem)] font-extrabold leading-[0.95]">Tippen Sie an, was weg soll</h1>
            <p className="mt-5 max-w-xl text-lg">Sie sehen sofort, was eine Sitzung Laser-Haarentfernung kostet und ob ein Paket günstiger ist.</p>

            <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-[1.35fr_1fr] lg:items-start">
              <div>
                <BodyMap chosen={chosen} included={included} onToggle={toggle} onPoint={setPointed} />
                <p aria-hidden="true" className="mt-6 hidden min-h-8 text-center text-xl font-semibold lg:block">
                  {pointedZone ? `${pointedZone.name}, ${euro(pointedZone.price, pointedZone.from)}` : null}
                </p>
              </div>

              <div className="rounded-3xl bg-white p-6 sm:p-8 lg:sticky lg:top-6">
                <fieldset>
                  <legend className="sr-only">Pakete für</legend>
                  <div className="grid grid-cols-2 gap-1 rounded-full bg-lilac p-1">
                    {GROUPS.map((entry) => (
                      <label key={entry.id} className="switch">
                        <input
                          type="radio"
                          name={`${id}-group`}
                          checked={group === entry.id}
                          onChange={() => setGroup(entry.id)}
                          className="sr-only"
                        />
                        {entry.name}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {price.lines.length ? (
                  <>
                    <ul className="mt-6 grid gap-2">
                      {price.lines.map((line) => (
                        <li key={line.id} className="flex justify-between gap-4">
                          <span>{line.name}</span>
                          <span className="whitespace-nowrap tabular-nums">{euro(line.price, line.from)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4" aria-live="polite">
                      <span className="font-semibold">Eine Sitzung</span>
                      <span className="text-5xl font-extrabold tabular-nums">{euro(price.total, price.from)}</span>
                    </p>
                    {saved > 0 ? (
                      <p className="mt-3">
                        Einzeln wären es {price.singleFrom ? "mindestens " : null}
                        {price.single} €, so sparen Sie {saved} €.
                        {price.extra.length ? ` Hell markiert und schon dabei: ${listed(price.extra.map((zone) => zone.name))}.` : null}
                      </p>
                    ) : null}
                    <a href="#anfrage" className="button mt-6 w-full">
                      Beratung anfragen
                    </a>
                    <button type="button" onClick={() => change(new Set())} className="mt-2 min-h-11 w-full underline underline-offset-4">
                      Auswahl leeren
                    </button>
                  </>
                ) : (
                  <p className="mt-6 text-lg">Noch nichts gewählt. Tippen Sie auf die Figur oder nehmen Sie die Liste darunter.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="preise" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <h2 className="text-4xl font-extrabold sm:text-5xl">Alle Stellen und Preise</h2>
          <p className="mt-3 text-lg">Preise je Sitzung. Was Sie hier ankreuzen, ist auch auf der Figur markiert.</p>
          <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <fieldset key={region}>
                <legend className="text-xl font-bold">{region}</legend>
                <div className="mt-2">
                  {all
                    .filter((zone) => zone.region === region)
                    .map((zone) => (
                      <label key={zone.id} className="line">
                        <input type="checkbox" checked={chosen.has(zone.id as ZoneId)} onChange={() => toggle(zone.id as ZoneId)} className="box" />
                        <span className="flex-1">{zone.name}</span>
                        <span className="tabular-nums">{euro(zone.price, zone.from)}</span>
                      </label>
                    ))}
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        {price.lines.length ? (
          <div className="sticky bottom-0 z-10 flex items-center justify-between gap-4 bg-ink px-5 py-3 text-white lg:hidden">
            <p className="text-2xl font-extrabold tabular-nums">{euro(price.total, price.from)}</p>
            <a href="#anfrage" className="button">
              Beratung anfragen
            </a>
          </div>
        ) : null}
      </div>

      <section id="anfrage" className="bg-sun">
        <div className="mx-auto grid max-w-6xl gap-x-14 gap-y-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2">
          {done ? (
            <div className="lg:col-span-2">
              <h2
                ref={(element) => {
                  element?.focus();
                }}
                tabIndex={-1}
                className="text-4xl font-extrabold outline-none sm:text-5xl"
              >
                Das wäre Ihre Anfrage
              </h2>
              <p className="mt-4 max-w-2xl text-xl">
                {names.length ? `Beratung zu ${listed(names)}, eine Sitzung für ${euro(price.total, price.from)}.` : "Beratung ohne Auswahl."}
              </p>
              <p className="mt-4 max-w-2xl">
                Das ist eine Demo: Es wurde nichts gesendet und nichts gespeichert. Auf einer echten Seite würde sich jetzt das Studio bei Ihnen
                melden.
              </p>
              <button type="button" onClick={() => setDone(false)} className="button button-dark mt-8">
                Anfrage ändern
              </button>
            </div>
          ) : (
            <>
              <div>
                <h2 className="text-4xl font-extrabold sm:text-5xl">Beratung anfragen</h2>
                <p className="mt-4 max-w-md text-lg" aria-live="polite">
                  {names.length
                    ? `Ihre Auswahl: ${listed(names)}. Eine Sitzung kostet ${euro(price.total, price.from)}.`
                    : "Sie haben noch keine Stelle gewählt. Das geht auch erst im Gespräch."}
                </p>
              </div>
              <form method="post" ref={form} noValidate onSubmit={onSubmit} className="grid gap-5">
                {field("name", "Ihr Name", "name")}
                {field("contact", "Telefon oder E-Mail")}
                <button type="submit" className="button button-dark">
                  Beratung anfragen
                </button>
                <p>In dieser Demo wird nichts gesendet.</p>
              </form>
            </>
          )}
        </div>
      </section>
    </>
  );
}
