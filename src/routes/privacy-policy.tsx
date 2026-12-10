import { createFileRoute, Link } from "@tanstack/react-router";
import { privacyPolicy } from "@/lib/privacy-policy";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    privacyPolicy
      ? pageHead(
          "/privacy-policy",
          "Privacy Policy | Facebuilds",
          "Read the Facebuilds LLP Privacy Policy.",
        )
      : {
          meta: [{ title: "Privacy Policy | Facebuilds" }, { name: "robots", content: "noindex" }],
        },
  component: PrivacyPolicyPage,
});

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
        {privacyPolicy ? (
          <>
            <p className="mt-4">
              Facebuilds LLP | Last updated:{" "}
              <time dateTime={privacyPolicy.updated}>{privacyPolicy.displayDate}</time>
            </p>
            {privacyPolicy.sections.map(({ heading, paragraphs }) => (
              <section key={heading} className="mt-8 space-y-3 leading-relaxed">
                <h2 className="text-2xl font-semibold">{heading}</h2>
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </>
        ) : (
          <p className="mt-4">The Privacy Policy is pending publication.</p>
        )}
      </article>
    </main>
  );
}
