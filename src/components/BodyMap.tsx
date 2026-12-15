import type { ReactNode } from "react";

import type { ZoneId } from "@/src/content/studio";

/**
 * The body as a jointed paper figure: one part per zone on the price list, drawn from lines and simple shapes. It is a
 * second way to choose for pointer and touch; the list beside it holds the real checkboxes, so the drawing is hidden
 * from assistive technology. One figure for everyone, without gender and without detail.
 */
interface Props {
  chosen: ReadonlySet<ZoneId>;
  /** Zones a package brings along without having been chosen. */
  included: ReadonlySet<string>;
  onToggle: (id: ZoneId) => void;
  onPoint: (id: ZoneId | null) => void;
}

function Figure({ label, viewBox, className, children }: { label: string; viewBox: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <svg viewBox={viewBox} className="figure" focusable="false">
        {children}
      </svg>
      <p className="mt-2 text-center">{label}</p>
    </div>
  );
}

/** Limbs are thick round lines; `right` mirrors a shape to the other side of the body. */
const Both = ({ children, width }: { children: ReactNode; width: number }) => (
  <>
    {children}
    <g transform={`translate(${width} 0) scale(-1 1)`}>{children}</g>
  </>
);

export function BodyMap({ chosen, included, onToggle, onPoint }: Props) {
  const zone = (id: ZoneId, shape: ReactNode) => (
    <g className="zone" data-zone={id} data-on={chosen.has(id) ? "chosen" : included.has(id) ? "included" : undefined} onClick={() => onToggle(id)} onPointerEnter={() => onPoint(id)} onPointerLeave={() => onPoint(null)}>
      {shape}
    </g>
  );
  const limbs = (
    <>
      {zone("oberarme", <Both width={200}><path className="limb" strokeWidth="18" d="M47 124 41 168" /></Both>)}
      {zone("unterarme", <Both width={200}><path className="limb" strokeWidth="15" d="M38 190 31 232" /></Both>)}
      {zone("haende", <Both width={200}><ellipse cx="28" cy="256" rx="9" ry="13" /></Both>)}
      {zone("oberschenkel", <Both width={200}><path className="limb" strokeWidth="32" d="M80 280 77 342" /></Both>)}
      {zone("unterschenkel", <Both width={200}><path className="limb" strokeWidth="24" d="M77 376 78 440" /></Both>)}
      {zone("fuesse", <Both width={200}><ellipse cx="74" cy="467" rx="16" ry="9" /></Both>)}
    </>
  );
  return (
    <div aria-hidden="true" className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-[1fr_1fr_0.8fr] sm:items-center">
      <Figure label="Vorne" viewBox="10 4 180 476">
        <ellipse className="still" cx="100" cy="36" rx="23" ry="29" />
        {zone("hals", <rect x="89" y="69" width="22" height="18" rx="5" />)}
        {zone("schultern", <Both width={200}><circle cx="52" cy="100" r="11" /></Both>)}
        {zone("dekollete", <path className="block" d="M72 94h56l3 15H69z" />)}
        {zone("brust", <path className="block" d="M74 118h52l-2 34H76z" />)}
        {zone("brustwarzen", <Both width={200}><circle className="dot" cx="87" cy="137" r="5" /></Both>)}
        {zone("achseln", <Both width={200}><circle className="dot" cx="63.500" cy="124" r="6" /></Both>)}
        {zone("bauch", <path className="block" d="M75 161h50l5 52H70z" />)}
        {zone("intim", <path className="block" d="M69 222h62l-25 30h-12z" />)}
        {limbs}
      </Figure>
      <Figure label="Hinten" viewBox="10 4 180 476">
        <ellipse className="still" cx="100" cy="36" rx="23" ry="29" />
        {zone("nacken", <rect x="89" y="69" width="22" height="18" rx="5" />)}
        {zone("schultern", <Both width={200}><circle cx="52" cy="100" r="11" /></Both>)}
        {zone("ruecken", <path className="block" d="M71 94h58l-4 60 4 46H71l4-46z" />)}
        {zone("po", <Both width={200}><path className="block" d="M71 209h26v30q-13 12-28 2z" /></Both>)}
        {limbs}
      </Figure>
      <Figure label="Gesicht" viewBox="0 0 160 200" className="col-span-2 mx-auto w-3/5 sm:col-span-1 sm:w-full">
        {zone("ohren", <Both width={160}><ellipse cx="17" cy="100" rx="10" ry="18" /></Both>)}
        <path className="still" d="M80 10c36 0 52 28 52 66 0 62-24 112-52 112S28 138 28 76c0-38 16-66 52-66z" />
        {zone("augenbrauen", <Both width={160}><path className="limb" strokeWidth="9" d="M45 68q12-8 24-2" /></Both>)}
        {zone("koteletten", <Both width={160}><path className="limb" strokeWidth="10" d="M35 86l4 26" /></Both>)}
        {zone("wangen", <Both width={160}><circle cx="55" cy="118" r="12" /></Both>)}
        {zone("oberlippe", <path className="limb" strokeWidth="8" d="M67 134q13-5 26 0" />)}
        {zone("kinn", <ellipse cx="80" cy="169" rx="15" ry="9" />)}
        <path className="ink-line" d="M47 86q10 6 20 0M93 86q10 6 20 0M80 92v22q0 4 5 3M67 147q13 7 26 0" />
      </Figure>
    </div>
  );
}
