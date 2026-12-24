import { describe, expect, it } from "vitest";
import {
  REPLIES,
  buildMessage,
  bySoonest,
  countdown,
  dialable,
  formatEventDate,
  formatPhone,
  matches,
  parseMessage,
  toCsv,
  waitingFor,
  type Inquiry,
} from "@/lib/inquiry";

const now = new Date(2026, 11, 23, 17, 30);
const make = (over: Partial<Inquiry>): Inquiry => ({
  id: "1",
  name: "ana ruiz",
  email: "ana@example.com",
  phone: "4155550100",
  event_type: "Birthday",
  event_date: "2027-01-09",
  message: "Hello",
  package: null,
  ai_summary: null,
  ai_summary_claimed_at: null,
  status: "new",
  created_at: "2026-12-16T14:29:28Z",
  ...over,
});

describe("messages", () => {
  it("saves the service and city, and reads them back", () => {
    const saved = buildMessage({ serviceType: "Balloon Arch", city: " San Carlos ", message: " Blue\nand white " });
    expect(saved).toBe("Interested in: Balloon Arch\nCity or venue: San Carlos\nBlue\nand white");
    expect(parseMessage(saved)).toEqual({ service: "Balloon Arch", city: "San Carlos", text: "Blue\nand white" });
  });

  it("leaves older messages alone", () => {
    expect(parseMessage("Hi there\n\nThanks")).toEqual({ service: "", city: "", text: "Hi there\n\nThanks" });
  });
});

describe("dates", () => {
  it("shows the date the customer chose, not the day before", () => {
    expect(formatEventDate("2027-01-09")).toBe("Sat, Jan 9, 2027");
  });

  it("counts whole calendar days", () => {
    expect(countdown("2026-12-23", now)).toBe("Today");
    expect(countdown("2026-12-24", now)).toBe("Tomorrow");
    expect(countdown("2027-01-09", now)).toBe("In 17 days");
    expect(countdown("2026-10-13", now)).toBe("Date passed");
    expect(waitingFor(new Date(2026, 11, 16, 23, 0).toISOString(), now)).toBe("7 days");
  });

  it("puts the soonest event first and passed dates last", () => {
    const list = [
      make({ id: "past", event_date: "2026-10-13" }),
      make({ id: "none", event_date: null }),
      make({ id: "may", event_date: "2027-05-01" }),
      make({ id: "jan" }),
    ];
    expect(list.sort(bySoonest(now)).map((i) => i.id)).toEqual(["jan", "may", "none", "past"]);
  });
});

describe("contact", () => {
  it("formats and dials US numbers", () => {
    expect(formatPhone("412-555-0120")).toBe("(412) 555-0120");
    expect(dialable("1 (412) 555-0120")).toBe("+14125550120");
    expect(formatPhone("+44 20 7946 0000")).toBe("+44 20 7946 0000");
  });

  it("finds people by name, message or phone digits", () => {
    expect(matches(make({}), "RUIZ")).toBe(true);
    expect(matches(make({}), "555-01")).toBe(true);
    expect(matches(make({}), "zzz")).toBe(false);
  });

  it("starts every reply with the customer's first name and promises no price", () => {
    for (const r of REPLIES) {
      const text = r.write(make({}));
      expect(text.startsWith("Hi Ana, ")).toBe(true);
      expect(text).toContain("your birthday party on January 9");
      expect(text).not.toMatch(/\$|—/);
    }
  });
});

describe("spreadsheet", () => {
  it("keeps commas and quotes, and stops cells from running as formulas", () => {
    const csv = toCsv([make({ name: '=HYPERLINK("x")', message: 'Say "hi", please' })]);
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`);
    expect(csv).toContain('"Say ""hi"", please"');
  });
});
