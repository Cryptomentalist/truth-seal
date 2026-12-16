import { describe, it, expect } from "vitest";
import { gawaAccess, missingRequired } from "./content";

const full = { name: "Anna Nowak", email: "anna@example.com", location: "Polska, Gdynia", gift: "x", hindsight: "y" };

describe("GAWA application can be sent only when complete", () => {
  it("accepts an application with every required answer", () => {
    expect(missingRequired(full)).toEqual([]);
  });
  it("blocks sending when the two key questions are unanswered", () => {
    expect(missingRequired({ ...full, gift: " ", hindsight: "" })).toEqual(["gift", "hindsight"]);
  });
  it("blocks sending with an invalid contact email", () => {
    expect(missingRequired({ ...full, email: "anna@" })).toEqual(["email"]);
  });
});

describe("GAWA Club opens only after approval and payment", () => {
  it("asks an approved applicant to pay before entering", () => {
    expect(gawaAccess("approved", false)).toBe("pay");
  });
  it("lets an approved, paying member in", () => {
    expect(gawaAccess("approved", true)).toBe("member");
  });
  it("keeps out a paying account that is not approved", () => {
    expect(gawaAccess("submitted", true)).toBe("waiting");
    expect(gawaAccess("declined", true)).toBe("waiting");
    expect(gawaAccess(null, true)).toBe("apply");
  });
});
