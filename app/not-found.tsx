import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="font-extrabold text-4xl sm:text-6xl">Diese Seite gibt es nicht</h1>
      <p className="mt-4 text-lg">Figur, Preise und Anfrage sind auf der Startseite.</p>
      <Link href="/" className="button mt-8">
        Zur Startseite
      </Link>
    </div>
  );
}
