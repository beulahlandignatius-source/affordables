import { describe, expect, it } from "vitest";
import { stageIndex, stageTimes, type TrackedOrder } from "@/lib/order-status";

describe("order journey", () => {
  it("orders the steps from placed to delivered", () => {
    expect(stageIndex("placed")).toBe(0);
    expect(stageIndex("on_the_way")).toBe(3);
    expect(stageIndex("delivered")).toBe(4);
  });

  it("shows a time only for steps the order has reached", () => {
    const order: TrackedOrder = {
      reference: "AGH-1", status: "packed", updatedAt: "2026-01-03T10:00:00Z",
      events: [
        { status: "placed", at: "2026-01-01T10:00:00Z" },
        { status: "preparing", at: "2026-01-02T10:00:00Z" },
        { status: "on_the_way", at: "2026-01-02T18:00:00Z" },
        { status: "packed", at: "2026-01-03T10:00:00Z" },
      ],
    };
    expect(stageTimes(order)).toEqual(["2026-01-01T10:00:00Z", "2026-01-02T10:00:00Z", "2026-01-03T10:00:00Z", undefined, undefined]);
  });
});
