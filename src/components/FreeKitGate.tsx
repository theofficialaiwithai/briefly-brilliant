import { useState } from "react";
import { Lock } from "lucide-react";
import { OPEN_MATCHES, isValidEmail, type KitLead } from "@/lib/freeKit";

type LockedMatch = {
  rank: number;
  category: string;
  section_focus: string;
  price_range: string;
};

const isFree = (p: string) => /free/i.test(p) || /^\$?0\b/.test(p);

const TealDot = () => (
  <span
    className="mr-2 mt-1.5 inline-block shrink-0 rounded-full"
    style={{ width: 7, height: 7, background: "#0D9488" }}
  />
);

export const LockedResourceCard = ({ r }: { r: LockedMatch }) => (
  <li
    className="relative overflow-hidden rounded-2xl border bg-white"
    style={{ borderColor: "#E5E7EB", padding: "28px 32px", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}
  >
    <div aria-hidden="true" style={{ filter: "blur(6px)", opacity: 0.7, userSelect: "none" }}>
      <div className="flex items-center gap-3">
        <span
          className="flex shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: "#0D9488", width: 28, height: 28, fontSize: "0.85rem", fontWeight: 700 }}
        >
          #{r.rank}
        </span>
        <span className="font-bold" style={{ fontSize: "1.25rem", color: "#1A1A2E" }}>
          Resource name shown after unlock
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span
          className="rounded-full px-2.5 py-0.5 font-medium"
          style={{ background: "#F3F4F6", color: "#6B7280", fontSize: "0.75rem" }}
        >
          {r.category}
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 font-medium"
          style={{ background: "#F3F4F6", color: "#6B7280", fontSize: "0.75rem" }}
        >
          {r.section_focus}
        </span>
      </div>
      <div className="mt-4 rounded-lg" style={{ background: "#F0FDFA", padding: "12px 16px" }}>
        <p style={{ fontSize: "0.9rem", color: "#4B5563", lineHeight: 1.6 }}>
          Your personal note on why this resource fits you appears here once you unlock it.
        </p>
      </div>
    </div>
    <div className="absolute inset-0 flex items-center justify-center">
      <span
        className="inline-flex items-center gap-2 rounded-full border bg-white font-semibold"
        style={{
          borderColor: "#E5E7EB",
          padding: "8px 16px",
          fontSize: "0.85rem",
          color: "#1A1A2E",
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
        }}
      >
        <Lock className="h-3.5 w-3.5" />
        Unlocks with your email
        <span
          className="rounded-full px-2 py-0.5"
          style={isFree(r.price_range) ? { background: "#F0FDF4", color: "#16A34A" } : { background: "#FFF7ED", color: "#D97706" }}
        >
          {isFree(r.price_range) ? "Free" : r.price_range}
        </span>
      </span>
    </div>
  </li>
);

export const KitGate = ({
  lockedCount,
  onUnlock,
}: {
  lockedCount: number;
  onUnlock: (lead: KitLead) => void;
}) => {
  const [email, setEmail] = useState("");
  const [followUps, setFollowUps] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const first = OPEN_MATCHES + 1;
  const last = OPEN_MATCHES + lockedCount;
  const title = lockedCount === 1 ? `Unlock match #${first}` : `Unlock matches #${first} and #${last}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    onUnlock({ email: email.trim(), followUps });
  };

  return (
    <div
      className="rounded-2xl bg-white"
      style={{ border: "2px solid #0D9488", padding: 24, boxShadow: "0 14px 34px rgba(13,148,136,0.16)" }}
    >
      <h2
        className="font-bold"
        style={{ fontFamily: "Playfair Display, serif", fontSize: "1.4rem", lineHeight: 1.2, color: "#1A1A2E" }}
      >
        {title}
      </h2>
      <p className="mt-2" style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.5 }}>
        Enter your email and we send all {OPEN_MATCHES + lockedCount} as a kit you can keep.
      </p>
      <ul className="mt-4 space-y-1.5">
        {[
          `${lockedCount} more ${lockedCount === 1 ? "match" : "matches"}, each with why it fits`,
          "Your kit by email, with a private link",
          "Save it to a free account later",
        ].map((t) => (
          <li key={t} className="flex items-start" style={{ fontSize: "0.875rem", color: "#374151" }}>
            <TealDot />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <form onSubmit={submit} noValidate className="mt-5">
        <label htmlFor="kit-gate-email" className="sr-only">
          Email address
        </label>
        <input
          id="kit-gate-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="w-full outline-none"
          style={{ border: "1.5px solid #E5E7EB", borderRadius: 12, padding: "11px 14px", fontSize: "0.95rem" }}
        />
        <label
          className="mt-3 flex cursor-pointer items-start gap-2"
          style={{ fontSize: "0.8rem", color: "#6B7280", lineHeight: 1.4 }}
        >
          <input
            type="checkbox"
            checked={followUps}
            onChange={(e) => setFollowUps(e.target.checked)}
            className="mt-0.5"
            style={{ accentColor: "#0D9488" }}
          />
          <span>Also send me a short follow-up on day 2 and day 5. Unsubscribe anytime.</span>
        </label>
        <button
          type="submit"
          className="mt-4 w-full font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: "#0D9488", borderRadius: 99, padding: "12px 0", fontSize: "0.95rem" }}
        >
          Unlock my {lockedCount} {lockedCount === 1 ? "match" : "matches"}
        </button>
        {error && (
          <p role="alert" className="mt-2" style={{ fontSize: "0.8rem", color: "#B91C1C" }}>
            {error}
          </p>
        )}
      </form>
      <p className="mt-3 text-center" style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>
        Your kit is sent either way. No credit card.
      </p>
    </div>
  );
};
