import Link from "next/link";

export const metadata = {
  title: "About — OmniScope",
  description: "Learn more about the OmniScope video discovery platform.",
};

export default function AboutPage() {
  return (
    <main>
      <article className="legal-page">
        <Link href="/" className="legal-back">
          ← Back to OmniScope
        </Link>
        <h1>About OmniScope</h1>
        <p>
          OmniScope is a curated digital media and video discovery platform
          built to deliver educational tutorials, technical architecture deep
          dives, and original creator productions in a fast, distraction-free
          environment.
        </p>
        <h2>Our Mission</h2>
        <p>
          We organize high-signal video episodes alongside written insights so
          viewers on both mobile and desktop devices can learn, search, and
          share knowledge effortlessly.
        </p>
      </article>
    </main>
  );
}
