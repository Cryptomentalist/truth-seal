import { describe, it, expect } from "vitest";
import { GOALS, TOOLS, toolsForGoal } from "./goals";

describe("17 goals map", () => {
  it("has the 17 goals in order", () => {
    expect(GOALS.map((g) => g.no)).toEqual(Array.from({ length: 17 }, (_, i) => i + 1));
  });
  it("shows the one Women on Boards record under goals 4, 5 and 17", () => {
    const [a, b, c] = [4, 5, 17].map((n) => toolsForGoal(n).find((t) => t.domain === "womenonboards.app"));
    expect(a).toBeDefined();
    expect(b).toBe(a);
    expect(c).toBe(a);
    expect(TOOLS.filter((t) => t.domain === "womenonboards.app")).toHaveLength(1);
  });
  it("gives Women on Boards S as the main area and G as the supporting one", () => {
    const wob = toolsForGoal(5)[0];
    expect(wob.primary.area).toBe("S");
    expect(wob.secondary?.area).toBe("G");
  });
  it("assigns every requested example project to its goals with a complete ESG card", () => {
    const expected: Record<string, number[]> = {
      "homopredictus.com": [4, 8, 9],
      "madeinpoland.info": [8, 12, 17],
      "esg.legal": [8, 12, 13, 16],
      "starsa.org": [8, 9, 17],
      "bison-fellowship.com": [4, 9, 17],
      "ada-margo.com": [4, 8, 10],
      "bjorg-tech.com": [7, 9, 11, 13],
      "sawada.love": [3, 17],
      "tqm.info": [4, 8, 12],
      "fractal88.com": [8, 9, 12],
      "teleport-transport.com": [8, 9, 11],
    };
    for (const [domain, goals] of Object.entries(expected)) {
      const matches = TOOLS.filter((tool) => tool.domain === domain);
      expect(matches, domain).toHaveLength(1);
      expect(matches[0].goals, domain).toEqual(goals);
      expect(matches[0].primary.why.pl.length, domain).toBeGreaterThan(0);
      expect(matches[0].action.pl.length, domain).toBeGreaterThan(0);
      expect(matches[0].cta.en.length, domain).toBeGreaterThan(0);
    }
  });
  it("leaves a goal without a tool empty instead of inventing one", () => {
    expect(toolsForGoal(1)).toEqual([]);
  });
});
