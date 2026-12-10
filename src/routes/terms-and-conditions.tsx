import { privacyPolicy } from "@/lib/privacy-policy";
import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { terms } from "@/lib/terms-content";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () =>
    pageHead(
      "/terms-and-conditions",
      "Terms & Conditions | Facebuilds",
      "Read the terms governing the use of the Facebuilds website and services provided by Facebuilds LLP.",
    ),
  component: TermsPage,
});

function linkTermsReferences(paragraph: string) {
  return paragraph.split(/(growth@facebuilds\.com|\+91 70300 30155|Privacy Policy)/).map((part) => {
    if (part === "growth@facebuilds.com" || part === "+91 70300 30155") {
      const href =
        part === "growth@facebuilds.com" ? `mailto:${part}` : `tel:${part.replaceAll(" ", "")}`;
      return (
        <a key={part} href={href} className="underline underline-offset-4">
          {part}
        </a>
      );
    }
    if (part === "Privacy Policy" && privacyPolicy) {
      return (
        <Link key={part} to="/privacy-policy" className="underline underline-offset-4">
          {part}
        </Link>
      );
    }
    return part;
  });
}

function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-20">
      <Link to="/" className="underline underline-offset-4">
        Back to Facebuilds
      </Link>
      <article aria-labelledby="terms-title" className="mt-8">
        <h1
          id="terms-title"
          className="font-[family-name:var(--font-display)] text-4xl font-medium sm:text-5xl"
        >
          Terms &amp; Conditions
        </h1>
        <p className="mt-4">
          Facebuilds LLP | Last updated: <time dateTime="2026-12-09">9 December 2026</time>
        </p>
        {terms.map(({ heading, paragraphs }) => (
          <div key={heading} className="mt-8 space-y-3 leading-relaxed">
            {heading && <h2 className="text-2xl font-semibold">{heading}</h2>}
            {paragraphs.every((paragraph) => paragraph.startsWith("• ")) ? (
              <ul className="list-disc space-y-2 pl-6">
                {paragraphs.map((paragraph) => (
                  <li key={paragraph}>{paragraph.slice(2)}</li>
                ))}
              </ul>
            ) : (
              paragraphs.map((paragraph) => <p key={paragraph}>{linkTermsReferences(paragraph)}</p>)
            )}
          </div>
        ))}
      </article>
    </main>
  );
}
