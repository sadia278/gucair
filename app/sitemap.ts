import type { MetadataRoute } from "next";
import { navLinks } from "@/lib/site";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navLinks.map((link) => link.href), "/privacy"].map((path) => ({ url: `${siteUrl}${path}` }));
}
