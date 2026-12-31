import { describe, it, expect, afterEach, beforeEach } from "vitest";
import formatter from "../../../src/reuse/modules/util/formatter";

describe("formatter timezone offset", () => {
  const originalTZ = process.env.TZ;

  beforeEach(() => {
    process.env.TZ = "UTC";
  });

  afterEach(() => {
    if (originalTZ === undefined) {
      delete process.env.TZ;
    } else {
      process.env.TZ = originalTZ;
    }
  });

  it.each([
    ["Asia/Kolkata", "2026-01-15T12:00:00Z", "15.01.2026 17:30:00 GMT+05:30"],
    ["Asia/Kathmandu", "2026-01-15T12:00:00Z", "15.01.2026 17:45:00 GMT+05:45"],
    ["Australia/Eucla", "2026-01-15T12:00:00Z", "15.01.2026 20:45:00 GMT+08:45"],
    ["Australia/Adelaide", "2026-01-15T12:00:00Z", "15.01.2026 22:30:00 GMT+10:30"],
    ["Australia/Adelaide", "2026-07-15T12:00:00Z", "15.07.2026 21:30:00 GMT+09:30"],
    ["America/St_Johns", "2026-01-15T12:00:00Z", "15.01.2026 08:30:00 GMT-03:30"],
    ["America/St_Johns", "2026-07-15T12:00:00Z", "15.07.2026 09:30:00 GMT-02:30"],
    ["Africa/Monrovia", "1970-01-01T12:00:00Z", "01.01.1970 11:15:30 GMT-00:44"],
    ["Europe/Berlin", "2026-01-15T12:00:00Z", "15.01.2026 13:00:00 GMT+01:00"],
    ["Europe/Berlin", "2026-07-15T12:00:00Z", "15.07.2026 14:00:00 GMT+02:00"],
    ["America/New_York", "2026-01-15T12:00:00Z", "15.01.2026 07:00:00 GMT-05:00"],
    ["Pacific/Kiritimati", "2026-01-15T12:00:00Z", "16.01.2026 02:00:00 GMT+14:00"],
    ["Etc/GMT+12", "2026-01-15T12:00:00Z", "15.01.2026 00:00:00 GMT-12:00"],
    ["UTC", "2026-01-15T12:00:00Z", "15.01.2026 12:00:00 GMT-00:00"]
  ])("formats %s at %s", (tz, instant, expected) => {
    process.env.TZ = tz;
    const date = new Date(instant);
    const before = date.getTime();
    expect(formatter.formatDateWithTime(date, "dd.mm.yyyy HH:mm:ss z")).toBe(expected);
    expect(date.getTime()).toBe(before);
  });

  it("formats the 12-hour format with the correct offset", () => {
    process.env.TZ = "Asia/Kolkata";
    expect(formatter.formatDateWithTime(new Date("2026-01-15T12:00:00Z"), "dd.mm.yyyy h:mm:ss a z")).toBe("15.01.2026 5:30:00 PM GMT+05:30");
  });

  it.each([Date.UTC(2020, 0, 1), Date.UTC(1970, 0, 1), Date.UTC(2026, 11, 31, 23, 59, 59)])("reconstructs the original instant at %i", (instant) => {
    for (const tz of ["Asia/Kolkata", "Asia/Kathmandu", "Australia/Lord_Howe", "Pacific/Chatham", "America/St_Johns", "Asia/Tehran", "UTC"]) {
      process.env.TZ = tz;
      const formatted = formatter.formatDateWithTime(new Date(instant), "yyyy-mm-dd HH:mm:ss z") as string;
      const match = formatted.match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) GMT([+-]\d{2}:\d{2})$/);
      expect(match).not.toBeNull();
      const [, day, time, offset] = match!;
      expect(new Date(day + "T" + time + offset).getTime(), tz + ": " + formatted).toBe(instant);
    }
  });
});
