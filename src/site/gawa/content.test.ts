import { describe, it, expect } from "vitest";
import { missingRequired } from "./content";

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
