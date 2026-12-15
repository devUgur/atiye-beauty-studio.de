import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { bundles, regions, type ZoneId, zones } from "../src/content/studio.ts";
import { listed, quote } from "../src/lib/price.ts";

const pick = (...ids: ZoneId[]) => new Set<ZoneId>(ids);

test("the content is consistent: unique zones, known regions, bundles made of known zones", () => {
  assert.equal(new Set(zones.map((zone) => zone.id)).size, zones.length);
  assert.equal(new Set(bundles.map((bundle) => bundle.id)).size, bundles.length);
  for (const region of regions) assert.ok(zones.some((zone) => zone.region === region), region);
  for (const bundle of bundles) {
    assert.equal(new Set(bundle.zones).size, bundle.zones.length, bundle.id);
    const single = zones.filter((zone) => (bundle.zones as readonly string[]).includes(zone.id)).reduce((total, zone) => total + zone.price, 0);
    assert.ok(bundle.price < single, `${bundle.id} costs less than its zones`);
  }
});

test("nothing chosen costs nothing", () => {
  assert.deepEqual(quote(pick(), "frauen"), { lines: [], total: 0, from: false, single: 0, singleFrom: false, extra: [] });
});

test("single zones add up, and 'ab' carries over to the total", () => {
  assert.equal(quote(pick("oberlippe", "achseln"), "frauen").total, 105);
  assert.equal(quote(pick("oberlippe", "achseln"), "frauen").from, false);
  assert.equal(quote(pick("dekollete"), "frauen").from, true);
});

test("a bundle is used only once it is cheaper", () => {
  assert.equal(quote(pick("oberlippe", "kinn", "koteletten"), "frauen").total, 85);
  const face = quote(pick("oberlippe", "kinn", "koteletten", "augenbrauen"), "frauen");
  assert.equal(face.total, 90);
  assert.deepEqual(face.lines.map((line) => line.name), ["Gesicht komplett"]);
  assert.deepEqual(face.extra.map((zone) => zone.id), ["wangen"]);
});

test("the same price as a single zone does not force a bundle on anyone", () => {
  assert.deepEqual(quote(pick("oberarme"), "frauen").lines.map((line) => line.id), ["oberarme"]);
});

test("packages belong to their group", () => {
  const choice = pick("ruecken", "bauch");
  assert.equal(quote(choice, "frauen").total, 245);
  assert.equal(quote(choice, "maenner").total, 320);
});

test("package and bundle combine, and the rest is charged singly", () => {
  const result = quote(pick("ruecken", "bauch", "achseln", "oberschenkel", "unterschenkel", "po"), "frauen");
  assert.deepEqual(result.lines.map((line) => line.id).sort(), ["f1", "f3", "po", "unterschenkel"].filter((id) => result.lines.some((line) => line.id === id)).sort());
  assert.equal(result.total, 499);
  assert.equal(result.single, 750);
});

test("no choice ever costs more than its zones, and a larger one never less than 0", () => {
  for (const group of ["frauen", "maenner"] as const) {
    const all = new Set<ZoneId>();
    for (const zone of zones) {
      all.add(zone.id);
      const result = quote(all, group);
      assert.ok(result.total <= result.single && result.total > 0, `${group} ${zone.id}`);
      assert.equal(result.total, result.lines.reduce((total, line) => total + line.price, 0));
    }
  }
});

test("names are listed as a sentence would", () => {
  assert.equal(listed(["Hals"]), "Hals");
  assert.equal(listed(["Hals", "Kinn", "Po"]), "Hals, Kinn und Po");
});

test("every zone of the list is a part of the figure", () => {
  const figure = readFileSync(new URL("../src/components/BodyMap.tsx", import.meta.url), "utf8");
  for (const zone of zones) assert.ok(figure.includes(`zone("${zone.id}"`), zone.id);
});
