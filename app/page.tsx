import { Planner } from "@/src/components/Planner";
import { steps } from "@/src/content/studio";
import { studioJsonLd } from "@/src/lib/jsonld";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd()) }} />
      <Planner />
      <section id="ablauf" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <h2 className="text-4xl font-extrabold sm:text-5xl">So läuft ein Termin ab</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <h3 className="text-2xl font-bold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-2">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 max-w-2xl text-soft">
          Ablauf und Preise sind nach der Website von 2025 zusammengestellt und vom Studio nicht bestätigt. Die Seite ersetzt keine ärztliche
          Beratung. Ob eine Behandlung für Sie passt, klärt das Gespräch.
        </p>
      </section>
    </>
  );
}
