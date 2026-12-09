import { describe, expect, it } from "vitest";
import { addressErrors, destinationLines, initials, isActiveOrder, orderMatches, passwordProblem, readItems } from "@/lib/account";

const address = { label: "Home", recipient: "Ama Mensah", phone: "024 123 4567", gps: "ga-183-9022", street: "", area: "East Legon", region: "Greater Accra", landmark: "", isDefault: false };

describe("account rules", () => {
  it("makes initials from the name, else the email", () => {
    expect(initials("ama serwaa mensah", "x@y.com")).toBe("AM");
    expect(initials("Kofi", "x@y.com")).toBe("K");
    expect(initials("", "zed@y.com")).toBe("Z");
  });

  it("treats an order as active until it is delivered", () => {
    expect(isActiveOrder("on_the_way")).toBe(true);
    expect(isActiveOrder("delivered")).toBe(false);
    expect(orderMatches("packed", "active")).toBe(true);
    expect(orderMatches("packed", "completed")).toBe(false);
    expect(orderMatches("delivered", "completed")).toBe(true);
    expect(orderMatches("delivered", "all")).toBe(true);
  });

  it("accepts a complete Ghana address", () => {
    expect(addressErrors(address)).toEqual({});
  });

  it("rejects a bad GPS code, phone and missing region", () => {
    const errors = addressErrors({ ...address, gps: "East Legon", phone: "12345", region: "" });
    expect(Object.keys(errors).sort()).toEqual(["gps", "phone", "region"]);
  });

  it("needs 8 characters and matching passwords", () => {
    expect(passwordProblem("short", "short")).toBeDefined();
    expect(passwordProblem("longenough", "different1")).toBeDefined();
    expect(passwordProblem("longenough", "longenough")).toBeUndefined();
  });

  it("reads saved order items and skips anything else", () => {
    expect(readItems([{ name: "Frame", sku: "A1", detail: "Color: Black", quantity: 2, total: 80, lens: "Single vision" }, "junk", { name: "No total" }])).toEqual([
      { name: "Frame", sku: "A1", detail: "Color: Black", quantity: 2, total: 80, lens: "Single vision" },
    ]);
    expect(readItems(null)).toEqual([]);
  });

  it("describes where an order goes", () => {
    expect(destinationLines({ mode: "pickup", branch: "osu" }, (id) => (id === "osu" ? "Osu branch" : undefined))).toEqual({ pickup: true, lines: ["Osu branch"] });
    expect(destinationLines({ mode: "delivery", gps: "GA-183-9022", town: "Osu", region: "Greater Accra", landmark: "" }, () => undefined)).toEqual({ pickup: false, lines: ["GA-183-9022", "Osu", "Greater Accra"] });
  });
});
