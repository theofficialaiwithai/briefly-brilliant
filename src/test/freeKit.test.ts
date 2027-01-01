import { beforeEach, describe, expect, it } from "vitest";
import {
  OPEN_MATCHES,
  clearKitLead,
  isGated,
  isValidEmail,
  loadKitLead,
  saveKitLead,
  splitMatches,
} from "@/lib/freeKit";

describe("isValidEmail", () => {
  it("accepts normal addresses and ignores surrounding spaces", () => {
    expect(isValidEmail("alex@example.com")).toBe(true);
    expect(isValidEmail("  alex@school.edu ")).toBe(true);
  });

  it("rejects missing parts", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("alex")).toBe(false);
    expect(isValidEmail("alex@")).toBe(false);
    expect(isValidEmail("alex@example")).toBe(false);
    expect(isValidEmail("a lex@example.com")).toBe(false);
  });
});

describe("isGated", () => {
  const lead = { email: "alex@example.com", followUps: false };

  it("gates a signed-out visitor with no email when the flag is on", () => {
    expect(isGated(5, false, null, true)).toBe(true);
  });

  it("never gates when the flag is off", () => {
    expect(isGated(5, false, null, false)).toBe(false);
  });

  it("does not gate signed-in users or people who gave an email", () => {
    expect(isGated(5, true, null, true)).toBe(false);
    expect(isGated(5, false, lead, true)).toBe(false);
  });

  it("does not gate when there is nothing to lock", () => {
    expect(isGated(OPEN_MATCHES, false, null, true)).toBe(false);
    expect(isGated(0, false, null, true)).toBe(false);
  });
});

describe("splitMatches", () => {
  const five = [1, 2, 3, 4, 5];

  it("opens the first three and locks the rest when gated", () => {
    expect(splitMatches(five, true)).toEqual({ open: [1, 2, 3], locked: [4, 5] });
  });

  it("opens everything when not gated", () => {
    expect(splitMatches(five, false)).toEqual({ open: five, locked: [] });
  });
});

describe("kit lead storage", () => {
  beforeEach(() => sessionStorage.clear());

  it("round-trips a lead", () => {
    saveKitLead({ email: "alex@example.com", followUps: true });
    expect(loadKitLead()).toEqual({ email: "alex@example.com", followUps: true });
  });

  it("returns null when nothing or junk is stored", () => {
    expect(loadKitLead()).toBeNull();
    sessionStorage.setItem("kitLead", "not json");
    expect(loadKitLead()).toBeNull();
    sessionStorage.setItem("kitLead", JSON.stringify({ followUps: true }));
    expect(loadKitLead()).toBeNull();
  });

  it("clears the lead", () => {
    saveKitLead({ email: "alex@example.com", followUps: false });
    clearKitLead();
    expect(loadKitLead()).toBeNull();
  });
});
