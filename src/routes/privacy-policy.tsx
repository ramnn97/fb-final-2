import { createFileRoute, Link } from "@tanstack/react-router";
import { privacyPolicy } from "@/lib/privacy-policy";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      "/privacy-policy",
      "Privacy Policy | Facebuilds",
      "Read the Facebuilds LLP Privacy Policy.",
    ),
  component: PrivacyPolicyPage,
});

const policyLinks: Readonly<Record<string, string>> = {
  "www.facebuilds.com": "http://www.facebuilds.com",
  "https://www.facebuilds.com": "https://www.facebuilds.com",
  "growth@facebuilds.com": "mailto:growth@facebuilds.com",
  "+91 70300 30155": "tel:+917030030155",
};

function renderParagraph(paragraph: string) {
  if (paragraph === "Facebuilds LLP") return <strong>{paragraph}</strong>;

  return paragraph
    .split(/((?:https:\/\/)?www\.facebuilds\.com|growth@facebuilds\.com|\+91 70300 30155)/)
    .map((part) => {
      const href = policyLinks[part];
      return href ? (
        <a className="underline underline-offset-4" href={href} key={part}>
          {part}
        </a>
      ) : (
        part
      );
    });
}

function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-20">
      <Link to="/" className="underline underline-offset-4">
        Back to Facebuilds
      </Link>
      <article aria-labelledby="privacy-title" className="mt-8">
        <h1
          id="privacy-title"
          className="font-[family-name:var(--font-display)] text-4xl font-medium sm:text-5xl"
        >
          Privacy Policy
        </h1>
        <p className="mt-4 font-semibold">Facebuilds LLP</p>
        <p className="mt-2 font-semibold">
          Proposed Effective Date:{" "}
          <time dateTime={privacyPolicy.effectiveDate}>{privacyPolicy.displayDate}</time>
        </p>
        {privacyPolicy.sections.map(({ heading, blocks }) => (
          <section key={heading} className="mt-8 space-y-3 leading-relaxed">
            <h2 className="text-2xl font-semibold">{heading}</h2>
            {blocks.map((block) =>
              typeof block === "string" ? (
                <p key={block}>{renderParagraph(block)}</p>
              ) : (
                <ul key={block[0]} className="list-disc space-y-2 pl-6">
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
