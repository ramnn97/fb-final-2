import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import type { FormEvent } from "react";

const Lanyard = lazy(() => import("@/components/Lanyard"));

export const Route = createFileRoute("/career")({
  head: () =>
    pageHead(
      "/career",
      "Careers | Facebuilds",
      "Apply to join the Facebuilds team in content strategy, video production, PR, growth marketing or creative automation.",
    ),
  component: CareerPage,
});

const careerRoles = [
  "Content Strategist",
  "Video Producer & Editor",
  "PR & Communications",
  "Growth Marketer",
  "AI Content & Automation",
  "Something else",
];

function CareerPage() {
  const [selectedRole, setSelectedRole] = useState("");
  const [formMessage, setFormMessage] = useState("");

  function handleApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const role = String(fields.get("role") || "");
    const name = String(fields.get("name") || "");
    const email = String(fields.get("email") || "");
    const portfolio = String(fields.get("portfolio") || "");
    const about = String(fields.get("about") || fields.get("message") || "").trim();
    const message = [
      "Hi FaceBuilds, I’d like to apply for a role.",
      "",
      `Role: ${role}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Portfolio or LinkedIn: ${portfolio || "Not provided"}`,
      `About me: ${about}`,
    ].join("\n");

    setFormMessage("Opening WhatsApp…");
    window.location.href = `https://wa.me/919272319184?text=${encodeURIComponent(message)}`;
  }

  return (
    <main className="career-experience career-form-only">
      <header className="career-experience-nav">
        <Link to="/" className="career-experience-brand" aria-label="FaceBuilds home">
          <img src="/logo-transparent.png" alt="FaceBuilds" />
        </Link>
        <Link to="/" className="career-nav-cta">
          <ArrowLeft aria-hidden="true" /> Back home
        </Link>
      </header>

      <section className="career-apply" id="application" aria-labelledby="career-apply-title">
        <div className="career-apply-aside">
          <h1 id="career-apply-title">
            HELLO, <em>CREATIVE MIND!</em>
          </h1>
          <p className="career-form-prompt">&lt; FILL IN THE FORM &gt;</p>
        </div>

        <form className="career-application" onSubmit={handleApplication}>
          <label className="career-sentence-row career-sentence-row-wide">
            <span>We want to collaborate with you on</span>
            <select
              name="role"
              required
              value={selectedRole}
              onChange={(event) => setSelectedRole(event.target.value)}
            >
              <option value="" disabled>
                Choose a role
              </option>
              {careerRoles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </label>
          <div className="career-sentence-row career-sentence-pair">
            <label>
              <span>My name is</span>
              <input name="name" autoComplete="name" placeholder="Full name" required />
            </label>
            <label>
              <span>and my email is</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email address"
                required
              />
            </label>
          </div>
          <label className="career-sentence-row career-sentence-row-wide">
            <span>My portfolio or LinkedIn is</span>
            <input name="portfolio" type="url" placeholder="https://" />
          </label>
          <label className="career-sentence-row career-sentence-row-wide career-sentence-about">
            <span>A little about me</span>
            <textarea
              name="about"
              rows={2}
              placeholder="What do you care about? What would you love to make?"
              required
            />
          </label>
          <div className="career-form-submit-row">
            <p className="career-form-message" role="status">
              {formMessage}
            </p>
            <button className="career-submit" type="submit">
              SEND
              <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </form>

        <div
          className="career-form-id-card"
          aria-label="Interactive FaceBuilds ID card. Drag to swing and click to turn it over."
        >
          <Suspense fallback={<div className="career-form-id-card-loading" aria-hidden="true" />}>
            <Lanyard
              frontImage="/logo-transparent.png"
              backImage="/logo-transparent.png"
              imageFit="contain"
              cardColor="#f7f4ef"
              orientation="portrait"
              finish="glossy"
              size={0.48}
              anchor="center"
              strapLength={0.4}
              strapColor="#1748e8"
              metal="silver"
              breeze={0.1}
              interactive
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
