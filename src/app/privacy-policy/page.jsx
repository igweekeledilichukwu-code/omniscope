import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — OmniScope",
  description: "Privacy Policy and cookie disclosures for OmniScope.",
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <article className="legal-page">
        <Link href="/" className="legal-back">
          ← Back to OmniScope
        </Link>
        <h1>Privacy Policy</h1>
        <p>Last updated: {new Date().getFullYear()}</p>
        <h2>Information We Collect</h2>
        <p>
          OmniScope does not require account registration to browse or watch
          public video feeds. Standard server logs and analytics may record
          non-identifying browser metadata to maintain site security and
          performance.
        </p>
        <h2>Third-Party Embedded Players</h2>
        <p>
          Videos displayed on OmniScope are served via privacy-enhanced
          YouTube and Facebook embeds. Interacting with embedded media players is
          subject to the respective privacy policies of YouTube (Google) and
          Meta.
        </p>
        <h2>Advertising & Cookies (Google AdSense)</h2>
        <p>
          OmniScope may display advertisements served by Google AdSense. Google
          uses cookies, including the DoubleClick cookie, to serve ads based on
          a user&apos;s prior visits to this website or other websites on the
          internet. Users may opt out of personalized advertising by visiting
          Google Ads Settings.
        </p>
      </article>
    </main>
  );
}
