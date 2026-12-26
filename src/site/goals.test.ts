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
  it("leaves a goal without a tool empty instead of inventing one", () => {
    expect(toolsForGoal(1)).toEqual([]);
  });
});
