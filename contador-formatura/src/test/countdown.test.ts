import { describe, expect, it } from "vitest";

import { getRemaining } from "@/lib/countdown";

describe("getRemaining", () => {
  it("splits the time left into days, hours, minutes and seconds", () => {
    const target = new Date("2026-12-18T18:00:00-03:00");
    const now = new Date("2026-12-07T14:19:30-03:00");

    expect(getRemaining(target, now)).toEqual({
      days: 11,
      hours: 3,
      minutes: 40,
      seconds: 30,
      done: false,
    });
  });

  it("stops at zero once the date has passed", () => {
    const target = new Date("2026-12-18T18:00:00-03:00");

    expect(getRemaining(target, new Date("2026-12-19T00:00:00-03:00"))).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      done: true,
    });
  });
});
