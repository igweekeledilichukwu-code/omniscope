import Link from "next/link";

export const metadata = {
  title: "Contact — OmniScope",
  description: "Get in touch with the OmniScope editorial and support team.",
};

export default function ContactPage() {
  return (
    <main>
      <article className="legal-page">
        <Link href="/" className="legal-back">
          ← Back to OmniScope
        </Link>
        <h1>Contact Us</h1>
        <p>
          Have a question, partnership inquiry, or content submission for
          OmniScope? Reach out directly using the contact details below.
        </p>
        <h2>Editorial & General Inquiries</h2>
        <p>Email: contact@omniscope.com</p>
        <h2>Response Time</h2>
        <p>We review and respond to all inquiries within 1–2 business days.</p>
      </article>
    </main>
  );
}
