import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** The demo stays out of search engines; the header in public/_headers says the same for every file. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
