import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Pages internes et futurs espaces privés (Phases 3 à 7).
      disallow: [
        "/design-system",
        "/en/design-system",
        "/admin",
        "/espace",
        "/en/account",
        "/api/",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
