import { VIDEOS } from "../data/videos";

export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://omniscope.example.com";

  const staticPages = ["", "/about", "/privacy-policy", "/terms", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "daily" : "monthly",
      priority: route === "" ? 1 : 0.6,
    })
  );

  const videoEntries = VIDEOS.map((video) => ({
    url: `${baseUrl}/?v=${video.id}`,
    lastModified: new Date(video.uploadDate),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...videoEntries];
}
