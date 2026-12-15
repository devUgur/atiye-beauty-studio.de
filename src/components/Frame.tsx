import Link from "next/link";

import { studio } from "@/src/content/studio";

/** Always visible: this is a portfolio demo, not the studio's site. */
export function DemoBanner() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-sm text-white">
      {studio.demo.notice}. Neu aufgebaut von{" "}
      <a className="underline underline-offset-2" href={studio.demo.authorUrl}>
        {studio.demo.author}
      </a>
      .
    </p>
  );
}

export function Header() {
  return (
    <header className="bg-lilac">
      <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="text-2xl font-extrabold leading-none" aria-label={`${studio.name}, Startseite`}>
          Atiye <span className="hidden sm:inline">Beauty Studio</span>
        </Link>
        <nav aria-label="Hauptnavigation" className="-mr-3 flex items-center font-medium">
          <Link className="nav-link" href="/#preise">
            Preise
          </Link>
          <Link className="nav-link" href="/#ablauf">
            Ablauf
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-6 px-5 py-12 sm:px-8">
        <div>
          <p className="text-2xl font-extrabold">{studio.name}</p>
          <p className="mt-1 text-lilac">{studio.kind}</p>
        </div>
        <nav aria-label="Rechtliches" className="-mx-3 flex">
          <Link className="nav-link" href="/impressum/">
            Impressum
          </Link>
          <Link className="nav-link" href="/datenschutz/">
            Datenschutz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
