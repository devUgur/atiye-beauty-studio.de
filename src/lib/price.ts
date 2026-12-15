import { type Bundle, bundles, type Group, type Zone, type ZoneId, zones } from "../content/studio.ts";

export interface Line {
  id: string;
  name: string;
  price: number;
  from: boolean;
  /** The bundle behind the line; a single zone has none. */
  bundle?: Bundle;
}

export interface Quote {
  lines: Line[];
  total: number;
  /** The total depends on the size of an area ("ab"). */
  from: boolean;
  /** What the same choice costs zone by zone. */
  single: number;
  singleFrom: boolean;
  /** Zones the bundles include although nobody chose them. */
  extra: Zone[];
}

const byId = new Map<string, Zone>(zones.map((zone) => [zone.id, zone]));
const sum = (list: readonly { price: number }[]) => list.reduce((total, entry) => total + entry.price, 0);

/**
 * The cheapest way to pay for a choice: every combination of the group's bundles is tried, the rest is charged zone by
 * zone. At most 2^7 combinations, so trying them all is exact and quick. On a tie, fewer bundles win.
 */
export function quote(chosen: ReadonlySet<ZoneId>, group: Group): Quote {
  const wanted: readonly Zone[] = zones.filter((zone) => chosen.has(zone.id));
  const offers = bundles.filter((bundle) => (!bundle.group || bundle.group === group) && bundle.zones.some((id) => chosen.has(id)));
  let best = { total: sum(wanted), used: [] as Bundle[], rest: wanted };
  for (let mask = 1; mask < 1 << offers.length; mask += 1) {
    const used = offers.filter((_, index) => mask & (1 << index));
    const covered = new Set<string>(used.flatMap((bundle) => bundle.zones));
    const rest = wanted.filter((zone) => !covered.has(zone.id));
    const total = sum(used) + sum(rest);
    if (total < best.total || (total === best.total && used.length < best.used.length)) best = { total, used, rest };
  }
  const covered = new Set<ZoneId>(best.used.flatMap((bundle) => bundle.zones));
  return {
    lines: [
      ...best.used.map((bundle) => ({ id: bundle.id, name: bundle.name, price: bundle.price, from: false, bundle })),
      ...best.rest.map((zone) => ({ id: zone.id, name: zone.name, price: zone.price, from: Boolean(zone.from) })),
    ],
    total: best.total,
    from: best.rest.some((zone) => zone.from),
    single: sum(wanted),
    singleFrom: wanted.some((zone) => zone.from),
    extra: [...covered].filter((id) => !chosen.has(id)).flatMap((id) => byId.get(id) ?? []),
  };
}

/** "a, b und c" */
export const listed = (names: readonly string[]): string => new Intl.ListFormat("de", { type: "conjunction" }).format(names);
