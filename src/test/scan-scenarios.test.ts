import { describe, expect, it } from "vitest";
import { scanScenarios } from "@/lib/seed";

describe("Shadow Scan scenario metrics", () => {
  it("provides six complete scenarios with four sources and three blind spots each", () => {
    expect(scanScenarios).toHaveLength(6);
    expect(new Set(scanScenarios.map((scenario) => scenario.id)).size).toBe(6);
    for (const scenario of scanScenarios) {
      expect(scenario.sources).toHaveLength(4);
      expect(scenario.blindSpots).toHaveLength(3);
    }
  });

  it.each([
    ["pipeline", 184500, [7, 3, 5]],
    ["churn", 96000, [3, 5, 2]],
    ["margin", 42000, [3, 4, 2]],
    ["delivery", 35000, [4, 3, 6]],
    ["orphan", 145000, [5, null, 4]],
    ["legal", null, [2, 4, 1]],
  ] as const)("keeps the specified exposure and counts for %s", (id, amount, counts) => {
    const scenario = scanScenarios.find((item) => item.id === id);
    expect(scenario).toBeDefined();
    expect(scenario?.riskAmount).toBe(amount);
    expect(scenario?.blindSpots.map((spot) => spot.value === "—" ? null : Number(spot.value))).toEqual(counts);
  });
});