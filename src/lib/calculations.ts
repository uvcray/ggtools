export type Frequency = "annual" | "quarterly" | "monthly" | "daily";
const frequencyPeriods: Record<Frequency, number> = { annual: 1, quarterly: 4, monthly: 12, daily: 365 };

export function percentageOf(value: number, percentage: number): number {
  return value * percentage / 100;
}
export function discountResult(price: number, percentage: number) {
  return { savings: percentageOf(price, percentage), finalPrice: price * (1 - percentage / 100) };
}
export function vatResult(value: number, rate: number, mode: "add" | "extract" = "add") {
  if (mode === "extract") {
    const net = value / (1 + rate / 100);
    return { vat: value - net, net, gross: value };
  }
  const vat = percentageOf(value, rate);
  return { vat, net: value, gross: value + vat };
}
export function tipResult(bill: number, percentage: number, people: number) {
  const tip = percentageOf(bill, percentage);
  const total = bill + tip;
  return { tip, total, perPerson: total / people };
}
function parseIsoDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split("-").map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const date = new Date(timestamp);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return timestamp;
}
export function dateDifference(start: string, end: string): number | null {
  const a = parseIsoDate(start), b = parseIsoDate(end);
  return a === null || b === null ? null : Math.abs(b - a) / 86_400_000;
}
export function compoundInterest(principal: number, annualRatePercent: number, years: number, frequency: Frequency) {
  const periodsPerYear = frequencyPeriods[frequency];
  const periods = periodsPerYear * years;
  const finalAmount = principal * Math.pow(1 + annualRatePercent / 100 / periodsPerYear, periods);
  return { finalAmount, interest: finalAmount - principal };
}
export function loanResult(amount: number, monthlyRatePercent: number, months: number) {
  const rate = monthlyRatePercent / 100;
  const monthlyPayment = rate === 0 ? amount / months : amount * rate / (1 - Math.pow(1 + rate, -months));
  const totalPayment = monthlyPayment * months;
  return { monthlyPayment, totalPayment, totalInterest: totalPayment - amount };
}
export function ageAt(birth: string, asOf: string) {
  const bornTime = parseIsoDate(birth), asOfTime = parseIsoDate(asOf);
  if (bornTime === null || asOfTime === null || bornTime > asOfTime) return null;
  const born = new Date(bornTime);
  const to = new Date(asOfTime);
  const monthDifference =
    (to.getUTCFullYear() - born.getUTCFullYear()) * 12 +
    (to.getUTCMonth() - born.getUTCMonth());

  // Add calendar months from the birth date, clamping month-end dates
  // (for example, 31 January + 1 month becomes 28/29 February).
  const dateAtMonthOffset = (offset: number) => {
    const year = born.getUTCFullYear() + Math.floor((born.getUTCMonth() + offset) / 12);
    const month = (born.getUTCMonth() + offset) % 12;
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return Date.UTC(year, month, Math.min(born.getUTCDate(), lastDay));
  };

  let totalMonths = monthDifference;
  if (dateAtMonthOffset(totalMonths) > asOfTime) totalMonths--;
  const monthAnchor = dateAtMonthOffset(totalMonths);
  const days = (asOfTime - monthAnchor) / 86_400_000;

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days,
  };
}
export function businessDaysBetween(start: string, end: string) {
  const a = parseIsoDate(start), b = parseIsoDate(end);
  if (a === null || b === null) return null;
  const from = Math.min(a, b), to = Math.max(a, b);
  let businessDays = 0;
  for (let day = from; day <= to; day += 86_400_000) {
    const weekday = new Date(day).getUTCDay();
    if (weekday !== 0 && weekday !== 6) businessDays++;
  }
  return { businessDays, calendarDays: (to - from) / 86_400_000 + 1 };
}
function parseTime(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hours = Number(match[1]), minutes = Number(match[2]);
  return hours <= 23 && minutes <= 59 ? hours * 60 + minutes : null;
}
export function timeDuration(start: string, end: string) {
  const from = parseTime(start), to = parseTime(end);
  if (from === null || to === null) return null;
  let duration = to - from;
  if (duration < 0) duration += 1_440;
  return { hours: Math.floor(duration / 60), minutes: duration % 60 };
}

export function convertByFactor(value: number, fromFactor: number, toFactor: number): number {
  return value * fromFactor / toFactor;
}
export function convertTemperature(value: number, from: "°C" | "°F" | "K", to: "°C" | "°F" | "K"): number {
  const celsius = from === "°C" ? value : from === "°F" ? (value - 32) * 5 / 9 : value - 273.15;
  return to === "°C" ? celsius : to === "°F" ? celsius * 9 / 5 + 32 : celsius + 273.15;
}
