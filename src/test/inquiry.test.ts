import { describe, expect, it } from "vitest";
import { buildMessage, formatEventDate } from "@/lib/inquiry";

describe("inquiries", () => {
  it("keeps the service and city the customer picked", () => {
    expect(buildMessage({ serviceType: "Balloon Arch", city: " San Carlos ", message: " Blue and white " })).toBe(
      "Interested in: Balloon Arch\nCity or venue: San Carlos\nBlue and white",
    );
    expect(buildMessage({ serviceType: "Flower Wall", city: "", message: "Hi" })).toBe("Interested in: Flower Wall\nHi");
  });

  it("shows the event date the customer chose", () => {
    expect(formatEventDate("2027-01-09")).toBe("Sat, Jan 9, 2027");
  });
});
