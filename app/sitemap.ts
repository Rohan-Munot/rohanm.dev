import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.rohanm.dev",
      lastModified: new Date("2026-05-30"),
    },
    {
      url: "https://www.rohanm.dev/work",
      lastModified: new Date("2026-05-30"),
    },
  ];
}
