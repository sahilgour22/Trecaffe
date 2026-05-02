import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://trecaffe.it";
  const locales = ["it", "en"];

  return locales.map((locale) => ({
    url: locale === "it" ? base : `${base}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "it" ? 1 : 0.8,
  }));
}
