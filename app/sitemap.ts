import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://faruq-oloyede.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    }
  ];
}
