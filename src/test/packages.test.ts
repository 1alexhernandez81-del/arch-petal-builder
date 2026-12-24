import { describe, expect, it } from "vitest";
import { PACKAGE_CHOICES, isPackage, opportunity } from "@/lib/packages";

describe("packages on the contact form", () => {
  it("offers Petite, Classic, Luxe and a la carte", () => {
    expect(PACKAGE_CHOICES.map((p) => p.value)).toEqual(["Petite", "Classic", "Luxe", "A la carte"]);
    expect(isPackage("Classic")).toBe(true);
    expect(isPackage("Not sure yet")).toBe(false);
  });

  it("shows the starting price as the opportunity", () => {
    expect(opportunity("Petite")).toBe("Petite, from $700");
    expect(opportunity("Classic")).toBe("Classic, from $1,200");
    expect(opportunity("Luxe")).toBe("Luxe, from $2,200");
    expect(opportunity(null)).toBe("");
  });
});
