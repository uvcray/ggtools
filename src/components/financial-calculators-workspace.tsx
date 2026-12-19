"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

type Locale = "en" | "tr";
type Tab = "percentage" | "discount" | "vat" | "tip";
type Result = [string, number];

const copy = {
  en: {
    tabs: ["Percentage", "Discount", "VAT", "Tip"],
    amount: "Amount",
    rate: "Rate (%)",
    people: "People",
    net: "Net price",
    gross: "Gross price",
    add: "Add VAT",
    extract: "Extract VAT",
    result: "Result",
    part: "Percentage amount",
    share: "Percentage share",
    savings: "You save",
    final: "Final price",
    vat: "VAT amount",
    total: "Total",
    tip: "Tip amount",
    perPerson: "Per person",
    local: "Calculations run locally in your browser.",
    invalid: "Enter valid values.",
  },
  tr: {
    tabs: ["Yüzde", "İndirim", "KDV", "Bahşiş"],
    amount: "Tutar",
    rate: "Oran (%)",
    people: "Kişi sayısı",
    net: "KDV hariç fiyat",
    gross: "KDV dahil fiyat",
    add: "KDV ekle",
    extract: "KDV ayır",
    result: "Sonuç",
    part: "Yüzde tutarı",
    share: "Yüzde karşılığı",
    savings: "İndirim tutarı",
    final: "İndirimli fiyat",
    vat: "KDV tutarı",
    total: "Toplam",
    tip: "Bahşiş tutarı",
    perPerson: "Kişi başı",
    local: "Hesaplamalar tarayıcında yapılır.",
    invalid: "Geçerli değerler gir.",
  },
};

export function FinancialCalculatorsWorkspace({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [tab, setTab] = useState<Tab>("percentage");
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState("10");
  const [people, setPeople] = useState("2");
  const [vatMode, setVatMode] = useState<"add" | "extract">("add");

  const a = Number(amount);
  const r = Number(rate);
  const p = Number(people);
  const validInputs =
    amount.trim() !== "" &&
    rate.trim() !== "" &&
    Number.isFinite(a) &&
    Number.isFinite(r) &&
    a >= 0 &&
    r >= 0 &&
    (tab !== "discount" || r <= 100) &&
    (tab !== "tip" || (people.trim() !== "" && Number.isSafeInteger(p) && p > 0));

  const format = (value: number) =>
    new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", {
      maximumFractionDigits: 2,
    }).format(value);

  let results: Result[] = [];
  if (validInputs) {
    if (tab === "percentage")
      results = [
        [t.part, (a * r) / 100],
        [t.share, r],
      ];
    if (tab === "discount")
      results = [
        [t.savings, (a * r) / 100],
        [t.final, a * (1 - r / 100)],
      ];
    if (tab === "vat") {
      results =
        vatMode === "add"
          ? [
              [t.vat, (a * r) / 100],
              [t.total, a * (1 + r / 100)],
            ]
          : [
              [t.vat, (a * r) / (100 + r)],
              [t.net, a / (1 + r / 100)],
            ];
    }
    if (tab === "tip")
      results = [
        [t.tip, (a * r) / 100],
        [t.total, a * (1 + r / 100)],
        [t.perPerson, (a * (1 + r / 100)) / p],
      ];
  }
  const valid = validInputs && results.every(([, value]) => Number.isFinite(value));

  return (
    <div className="workspace-card calculator-card">
      <div
        className="gen-actions"
        role="group"
        aria-label={locale === "tr" ? "Hesaplama türü" : "Calculation type"}
      >
        {(["percentage", "discount", "vat", "tip"] as Tab[]).map((key, index) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            className={tab === key ? "primary-button" : "secondary-button"}
            onClick={() => setTab(key)}
          >
            {t.tabs[index]}
          </button>
        ))}
      </div>
      <div className="calc-fields">
        <label className="calc-field">
          <span>
            {tab === "vat" && vatMode === "extract" ? t.gross : tab === "vat" ? t.net : t.amount}
          </span>
          <input
            type="number"
            min="0"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
        <label className="calc-field">
          <span>{t.rate}</span>
          <input
            type="number"
            min="0"
            max={tab === "discount" ? 100 : undefined}
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
        </label>
        {tab === "tip" ? (
          <label className="calc-field">
            <span>{t.people}</span>
            <input
              type="number"
              min="1"
              step="1"
              value={people}
              onChange={(event) => setPeople(event.target.value)}
            />
          </label>
        ) : null}
        {tab === "vat" ? (
          <label className="calc-field">
            <span>{t.result}</span>
            <select
              value={vatMode}
              onChange={(event) => setVatMode(event.target.value as "add" | "extract")}
            >
              <option value="add">{t.add}</option>
              <option value="extract">{t.extract}</option>
            </select>
          </label>
        ) : null}
      </div>
      <div className="calc-output" aria-live="polite">
        <div className="calc-output-heading">
          <Calculator size={17} />
          <span>{t.result}</span>
        </div>
        {valid ? (
          results.map(([label, value], index) => (
            <div
              className={
                index === results.length - 1 ? "calc-result calc-result-primary" : "calc-result"
              }
              key={label}
            >
              <span>{label}</span>
              <strong>{format(value)}</strong>
            </div>
          ))
        ) : (
          <p className="calc-empty">{t.invalid}</p>
        )}
      </div>
      <p className="calc-local-note">{t.local}</p>
    </div>
  );
}
