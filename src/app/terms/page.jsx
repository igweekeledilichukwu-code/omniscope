import Link from "next/link";

export const metadata = {
  title: "Terms of Service — OmniScope",
  description: "Terms of Service for using the OmniScope platform.",
};

export default function TermsPage() {
  return (
    <main>
      <article className="legal-page">
        <Link href="/" className="legal-back">
          ← Back to OmniScope
        </Link>
        <h1>Terms of Service</h1>
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing and using OmniScope, you agree to comply with these Terms
          of Service and all applicable laws and regulations.
        </p>
        <h2>Content & Intellectual Property</h2>
        <p>
          All original text, branding, interface design, and curated metadata on
          OmniScope remain the property of OmniScope and its respective
          creators. Embedded third-party videos remain the property of their
          respective copyright holders.
        </p>
        <h2>Disclaimer</h2>
        <p>
          All educational, technical, and informational content provided on
          OmniScope is for general informational purposes only and is offered
          &quot;as is&quot; without warranties of any kind.
        </p>
      </article>
    </main>
  );
}
