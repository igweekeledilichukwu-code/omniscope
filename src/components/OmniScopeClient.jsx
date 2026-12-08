"use client";

import { useState, useMemo } from "react";
import { VIDEOS, CATEGORIES } from "../data/videos";
import AdBanner from "./AdBanner";

export default function OmniScopeClient({ initialVideoId }) {
  const [activeVideo, setActiveVideo] = useState(
    () => VIDEOS.find((v) => v.id === initialVideoId) || VIDEOS[0]
  );
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const filteredVideos = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return VIDEOS.filter((video) => {
      const matchesCat =
        selectedCategory === "all" || video.category === selectedCategory;
      const matchesSearch =
        video.title.toLowerCase().includes(term) ||
        video.description.toLowerCase().includes(term);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const embedSrc =
    activeVideo.platform === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=0&rel=0`
      : `https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=${activeVideo.id}&show_text=0`;

  function handleSelectVideo(video) {
    setActiveVideo(video);
    document.title = `${video.title} — OmniScope`;

    const url = new URL(window.location.href);
    url.searchParams.set("v", video.id);
    window.history.pushState({}, "", url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleResetView() {
    setSearchQuery("");
    setSelectedCategory("all");
    handleSelectVideo(VIDEOS[0]);
  }

  function handleCopyDeepLink() {
    const shareUrl = `${window.location.origin}${window.location.pathname}?v=${activeVideo.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <>
      <header>
        <button
          type="button"
          className="brand-cluster"
          onClick={handleResetView}
        >
          <svg
            className="logo-svg"
            viewBox="0 0 100 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="omni-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#00E676" />
              </linearGradient>
            </defs>
            <path
              d="M30 15 C15 15, 6 24, 6 30 C6 36, 15 45, 30 45 C42 45, 48 34, 50 30 C52 34, 58 45, 70 45 C85 45, 94 36, 94 30 C94 24, 85 15, 70 15 C58 15, 52 26, 50 30 C48 26, 42 15, 30 15 Z"
              stroke="url(#omni-grad)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="48,24 58,30 48,36" fill="#FFFFFF" />
          </svg>
          <div className="brand-name">
            Omni<span>Scope</span>
          </div>
        </button>

        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search platform directory..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <main>
        <section className="featured-stage">
          <div className="player-aspect-wrapper">
            <iframe
              src={embedSrc}
              title={activeVideo.title}
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          </div>

          <div className="player-info">
            <div className="player-header">
              <h1 className="player-title">{activeVideo.title}</h1>
              <button
                type="button"
                className="share-btn"
                onClick={handleCopyDeepLink}
              >
                {copied ? (
                  "Link Copied!"
                ) : (
                  <>
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.499 2.499 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5z" />
                    </svg>
                    Share
                  </>
                )}
              </button>
            </div>

            <div className="player-meta">
              <span className="badge-category">{activeVideo.category}</span>
              <span>{activeVideo.uploadDate}</span>
              <span>•</span>
              <span>{activeVideo.platform.toUpperCase()}</span>
            </div>

            <p className="player-desc">{activeVideo.description}</p>

            {activeVideo.article && (
              <div className="stage-article">
                <p>{activeVideo.article}</p>
              </div>
            )}
          </div>
        </section>

        <AdBanner slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_MAIN} />

        <div className="filter-shelf">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              className={`pill-filter ${
                selectedCategory === cat.slug ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <section className="catalog-grid">
          {filteredVideos.length === 0 ? (
            <p className="empty-state">No matching videos found.</p>
          ) : (
            filteredVideos.map((video) => {
              const thumb =
                video.platform === "youtube"
                  ? `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`
                  : "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500";

              return (
                <article
                  key={video.id}
                  className="video-card"
                  onClick={() => handleSelectVideo(video)}
                >
                  <div className="card-thumb-wrap">
                    <img src={thumb} alt={video.title} loading="lazy" />
                    <span className="card-duration">{video.duration}</span>
                  </div>
                  <div className="card-body">
                    <h2 className="card-title">{video.title}</h2>
                    <div className="card-meta">
                      <span>{video.platform.toUpperCase()}</span>
                      <span>•</span>
                      <span>{video.uploadDate}</span>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </>
  );
}
  
