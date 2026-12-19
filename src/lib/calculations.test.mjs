import test from "node:test";
import assert from "node:assert/strict";
import {
  dateDifference,
  compoundInterest,
  loanResult,
  ageAt,
  businessDaysBetween,
  timeDuration,
  convertByFactor,
  convertTemperature,
} from "./calculations.ts";

test("date difference is absolute, leap-day aware, and rejects impossible dates", () => {
  assert.equal(dateDifference("2024-02-28", "2024-03-01"), 2);
  assert.equal(dateDifference("2024-03-01", "2024-02-28"), 2);
  assert.equal(dateDifference("2025-02-30", "2025-03-01"), null);
  assert.equal(dateDifference("", "2025-03-01"), null);
});

test("compound interest supports fractional periods and zero rate", () => {
  const monthly = compoundInterest(1000, 12, 0.5, "monthly");
  assert.ok(Math.abs(monthly.finalAmount - 1_000 * Math.pow(1.01, 6)) < 1e-9);
  assert.equal(compoundInterest(1000, 0, 5, "daily").finalAmount, 1000);
  assert.equal(compoundInterest(1000, 12, 0, "annual").interest, 0);
});

test("loan formula handles zero and positive monthly rates", () => {
  assert.deepEqual(loanResult(1200, 0, 12), {
    monthlyPayment: 100,
    totalPayment: 1200,
    totalInterest: 0,
  });
  const result = loanResult(100_000, 2, 12);
  assert.ok(result.monthlyPayment > 0);
  assert.ok(result.totalPayment > 100_000);
  assert.ok(Math.abs(result.totalPayment - result.monthlyPayment * 12) < 1e-8);
});

test("age calculation handles birthdays and rejects future birth dates", () => {
  assert.deepEqual(ageAt("2000-06-15", "2025-06-14"), { years: 24, months: 11, days: 30 });
  assert.deepEqual(ageAt("2000-06-15", "2025-06-15"), { years: 25, months: 0, days: 0 });
  assert.deepEqual(ageAt("2024-01-31", "2024-03-01"), { years: 0, months: 1, days: 1 });
  assert.deepEqual(ageAt("2023-01-31", "2023-03-01"), { years: 0, months: 1, days: 1 });
  assert.deepEqual(ageAt("2024-01-31", "2024-02-29"), { years: 0, months: 1, days: 0 });
  assert.equal(ageAt("2026-01-01", "2025-12-31"), null);
  assert.equal(ageAt("2025-02-30", "2025-03-01"), null);
});

test("business days are inclusive, exclude weekends, and support reversed dates", () => {
  assert.deepEqual(businessDaysBetween("2024-05-06", "2024-05-12"), {
    businessDays: 5,
    calendarDays: 7,
  });
  assert.deepEqual(businessDaysBetween("2024-05-12", "2024-05-06"), {
    businessDays: 5,
    calendarDays: 7,
  });
  assert.deepEqual(businessDaysBetween("2024-05-11", "2024-05-12"), {
    businessDays: 0,
    calendarDays: 2,
  });
  assert.equal(businessDaysBetween("2024-02-30", "2024-03-01"), null);
});

test("time duration supports overnight periods and validates clock values", () => {
  assert.deepEqual(timeDuration("22:30", "01:15"), { hours: 2, minutes: 45 });
  assert.deepEqual(timeDuration("09:00", "17:00"), { hours: 8, minutes: 0 });
  assert.deepEqual(timeDuration("09:00", "09:00"), { hours: 0, minutes: 0 });
  assert.equal(timeDuration("24:00", "01:00"), null);
});

test("unit conversions cover metric factors and temperature scales", () => {
  assert.equal(convertByFactor(1, 1000, 1), 1000);
  assert.equal(convertByFactor(1, 1, 1000), 0.001);
  assert.equal(convertTemperature(0, "°C", "°F"), 32);
  assert.equal(convertTemperature(32, "°F", "°C"), 0);
  assert.ok(Math.abs(convertTemperature(0, "°C", "K") - 273.15) < 1e-10);
});
