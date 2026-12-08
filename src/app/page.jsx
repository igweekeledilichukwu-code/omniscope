import { VIDEOS } from "../data/videos";
import OmniScopeClient from "../components/OmniScopeClient";

export async function generateMetadata({ searchParams }) {
  const resolvedParams = await searchParams;
  const videoId = resolvedParams?.v;

  const activeVideo = VIDEOS.find((v) => v.id === videoId) || VIDEOS[0];
  const ogImage =
    activeVideo.platform === "youtube"
      ? `https://img.youtube.com/vi/${activeVideo.id}/maxresdefault.jpg`
      : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200";

  return {
    title: `${activeVideo.title} — OmniScope`,
    description: activeVideo.description,
    openGraph: {
      type: "video.other",
      siteName: "OmniScope",
      title: activeVideo.title,
      description: activeVideo.description,
      images: [ogImage],
    },
  };
}

export default async function HomePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const videoId = resolvedParams?.v;
  const initialVideo = VIDEOS.find((v) => v.id === videoId) || VIDEOS[0];

  const embedUrl =
    initialVideo.platform === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${initialVideo.id}?autoplay=0&rel=0`
      : `https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=${initialVideo.id}&show_text=0`;

  const thumbUrl =
    initialVideo.platform === "youtube"
      ? `https://img.youtube.com/vi/${initialVideo.id}/hqdefault.jpg`
      : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: initialVideo.title,
    description: initialVideo.description,
    thumbnailUrl: [thumbUrl],
    uploadDate: `${initialVideo.uploadDate}T08:00:00+00:00`,
    contentUrl:
      initialVideo.platform === "youtube"
        ? `https://www.youtube.com/watch?v=${initialVideo.id}`
        : `https://www.facebook.com/watch/?v=${initialVideo.id}`,
    embedUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <OmniScopeClient initialVideoId={initialVideo.id} />
    </>
  );
}
