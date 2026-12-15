import { studio, type Zone, zones } from "@/src/content/studio";

/** The studio as structured data from the same content. No rating, address or phone: only what the demo shows. */
export function studioJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: studio.name,
    description: studio.kind,
    makesOffer: (zones as readonly Zone[]).map((zone) => ({
      "@type": "Offer",
      priceSpecification: { "@type": "PriceSpecification", priceCurrency: "EUR", ...(zone.from ? { minPrice: zone.price } : { price: zone.price }) },
      itemOffered: { "@type": "Service", name: `Laser-Haarentfernung ${zone.name}` },
    })),
  };
}
