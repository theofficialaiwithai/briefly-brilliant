import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { SEO } from "@/components/SEO";
import { clearKitLead, isValidEmail, saveKitLead } from "@/lib/freeKit";

const INSIDE = [
  {
    title: "5 matched resources",
    body: "Books, courses and practice tests picked for your score, your goal, your budget and your schedule.",
  },
  {
    title: "Why each one fits you",
    body: "A short, personal note on every match, so you know what to start with and why.",
  },
  {
    title: "A private link to keep",
    body: "Your kit is saved, and we email it to you, so you can come back to it any time.",
  },
];

const FreeKit = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const start = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address, or take the quiz first.");
      return;
    }
    saveKitLead({ email: email.trim(), followUps: false });
    navigate("/quiz");
  };

  const skip = () => {
    clearKitLead();
    navigate("/quiz");
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAF7F2" }}>
      <SEO
        title="Get your free LSAT starter kit — Briefly Brilliant"
        description="Answer 8 quick questions and get 5 LSAT resources matched to your score, your weak spot, and how you like to learn."
        path="/free-kit"
      />

      <header className="bg-white" style={{ borderBottom: "1px solid #E5E7EB" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo />
          <Link to="/auth" className="text-sm transition-colors hover:text-foreground" style={{ color: "#6B7280" }}>
            Sign in
          </Link>
        </div>
      </header>

      <main>
        <section
          className="px-6 text-center text-white"
          style={{
            background: "linear-gradient(135deg, #0D9488 0%, #0F766E 55%, #134E4A 100%)",
            padding: "64px 24px 72px",
          }}
        >
          <span
            className="inline-block rounded-full font-semibold uppercase"
            style={{
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.25)",
              padding: "7px 14px",
              fontSize: "0.75rem",
              letterSpacing: "0.08em",
            }}
          >
            Free · 5 minutes
          </span>
          <h1
            className="mx-auto mt-5 font-extrabold tracking-tight"
            style={{ fontFamily: "Playfair Display, serif", fontSize: "clamp(2.1rem, 5vw, 3.5rem)", lineHeight: 1.05, maxWidth: 820 }}
          >
            Get your free LSAT starter kit.
          </h1>
          <p className="mx-auto mt-5" style={{ maxWidth: 560, fontSize: "1.125rem", lineHeight: 1.5, color: "rgba(255,255,255,0.88)" }}>
            Answer 8 quick questions. We match you to 5 resources that fit your score, your weak spot, and how you like to learn.
          </p>

          <form
            onSubmit={start}
            noValidate
            className="mx-auto mt-8 flex flex-col gap-2 bg-white sm:flex-row sm:items-center"
            style={{ maxWidth: 520, borderRadius: 28, padding: 6, boxShadow: "0 18px 40px rgba(0,0,0,0.2)" }}
          >
            <label htmlFor="free-kit-email" className="sr-only">
              Email address
            </label>
            <input
              id="free-kit-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="min-w-0 flex-1 bg-transparent outline-none"
              style={{ padding: "10px 18px", fontSize: "0.95rem", color: "#1A1A2E" }}
            />
            <button
              type="submit"
              className="whitespace-nowrap font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "#0D9488", borderRadius: 99, padding: "12px 24px", fontSize: "0.95rem" }}
            >
              Get My Kit →
            </button>
          </form>
          <div role="alert" className="mt-2" style={{ minHeight: 20, fontSize: "0.85rem", color: "#FECACA" }}>
            {error}
          </div>
          <button
            type="button"
            onClick={skip}
            className="mt-1 underline underline-offset-4"
            style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.85)" }}
          >
            or take the quiz first, no email
          </button>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["8 questions", "5 matched resources", "Free, no credit card"].map((f) => (
              <span
                key={f}
                className="rounded-full"
                style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", padding: "6px 14px", fontSize: "0.8rem" }}
              >
                {f}
              </span>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6" style={{ padding: "48px 24px 64px" }}>
          <h2 className="mb-6 text-center font-bold" style={{ fontFamily: "Playfair Display, serif", fontSize: "1.75rem", color: "#1A1A2E" }}>
            What is in your kit
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {INSIDE.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border bg-white"
                style={{ borderColor: "#E5E7EB", padding: "20px 22px", boxShadow: "0 2px 20px rgba(0,0,0,0.05)" }}
              >
                <span
                  className="block rounded-full"
                  style={{ width: 12, height: 12, background: "#0D9488", boxShadow: "0 0 0 5px rgba(13,148,136,0.1)" }}
                />
                <h3 className="mt-3 font-semibold" style={{ fontSize: "1rem", color: "#1A1A2E" }}>
                  {c.title}
                </h3>
                <p className="mt-1" style={{ fontSize: "0.875rem", lineHeight: 1.5, color: "#6B7280" }}>
                  {c.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default FreeKit;
