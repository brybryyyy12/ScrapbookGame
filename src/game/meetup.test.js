import test from "node:test";
import assert from "node:assert/strict";
import { daysUntilMeetup } from "./meetup.js";

test("meet-up compares dates, including today and past dates", () => {
  const now = new Date(2026, 11, 2, 18, 0);
  assert.equal(daysUntilMeetup("2026-12-05", now), 3);
  assert.equal(daysUntilMeetup("2026-12-02", now), 0);
  assert.equal(daysUntilMeetup("2026-12-01", now), -1);
});

test("empty and invalid dates have no countdown", () => {
  for (const date of ["", "tomorrow", "2026-2-1", "2026-02-29", "2026-13-01", "2026-01-00", null]) {
    assert.equal(daysUntilMeetup(date), null, String(date));
  }
  assert.equal(daysUntilMeetup("2028-02-29", new Date(2028, 1, 28)), 1);
});

test("meet-up changes at local midnight and ignores daylight saving hour shifts", () => {
  const previousTZ = process.env.TZ;
  try {
    process.env.TZ = "Asia/Singapore";
    assert.equal(daysUntilMeetup("2026-12-03", new Date("2026-12-02T15:59:59Z")), 1);
    assert.equal(daysUntilMeetup("2026-12-03", new Date("2026-12-02T16:00:00Z")), 0);
    process.env.TZ = "America/New_York";
    assert.equal(daysUntilMeetup("2026-03-09", new Date("2026-03-07T23:59:59-05:00")), 2);
    assert.equal(daysUntilMeetup("2026-03-09", new Date("2026-03-08T00:00:00-05:00")), 1);
  } finally {
    if (previousTZ === undefined) delete process.env.TZ;
    else process.env.TZ = previousTZ;
  }
});
