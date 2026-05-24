import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://urbannest.in";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/rooms`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/rooms/premier-suite`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/rooms/executive-suite`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/rooms/signature-king`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/rooms/deluxe-balcony`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/amenities`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/location`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
