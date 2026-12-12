"use client";

import { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";

type Props={slug:string;locale:"en"|"tr"};
const labels={
 en:{first:"Value",second:"Percentage",base:"Base value",price:"Original price",discount:"Discount (%)",net:"Net price",rate:"VAT rate (%)",gross:"Gross price (including VAT)",bill:"Bill amount",tip:"Tip (%)",people:"People",start:"Start date",end:"End date",principal:"Initial amount",annualRate:"Annual interest rate (%)",years:"Duration (years)",frequency:"Compounding frequency",annual:"Annually",quarterly:"Quarterly",monthly:"Monthly",daily:"Daily",result:"Result",ofValue:"Percentage of value",share:"Percentage share",savings:"You save",finalPrice:"Final price",vatAmount:"VAT amount",total:"Total including VAT",tipAmount:"Tip amount",perPerson:"Per person",days:"Elapsed days",finalAmount:"Final amount",interest:"Interest earned",assumptions:"Assumes a constant annual rate, no additional deposits, taxes or fees. Results are estimates.",empty:"Enter values to calculate.",local:"Calculations run locally in your browser.",birth:"Date of birth",asOf:"Calculate age on",yearsLabel:"Years",monthsLabel:"Months",daysLabel:"Days",loanAmount:"Loan amount",loanRate:"Monthly interest rate (%)",loanMonths:"Installments (months)",monthlyPayment:"Monthly installment",totalPayment:"Total repayment",totalInterest:"Total interest",startTime:"Start time",endTime:"End time",hours:"Hours",minutes:"Minutes",businessDays:"Business days",calendarDays:"Calendar days"},
 tr:{first:"Değer",second:"Yüzde",base:"Referans değer",price:"İlk fiyat",discount:"İndirim (%)",net:"KDV hariç fiyat",rate:"KDV oranı (%)",gross:"KDV dahil fiyat",bill:"Hesap tutarı",tip:"Bahşiş (%)",people:"Kişi sayısı",start:"Başlangıç tarihi",end:"Bitiş tarihi",principal:"Başlangıç tutarı",annualRate:"Yıllık faiz oranı (%)",years:"Süre (yıl)",frequency:"Faiz işletme sıklığı",annual:"Yıllık",quarterly:"Üç aylık",monthly:"Aylık",daily:"Günlük",result:"Sonuç",ofValue:"Değerin yüzdesi",share:"Yüzde karşılığı",savings:"Kazancın",finalPrice:"İndirimli fiyat",vatAmount:"KDV tutarı",total:"KDV dahil toplam",tipAmount:"Bahşiş tutarı",perPerson:"Kişi başı",days:"Geçen gün",finalAmount:"Son tutar",interest:"Faiz getirisi",assumptions:"Sabit yıllık oran, ek ödeme, vergi ve masraf olmadığı varsayılır. Sonuçlar tahminidir.",empty:"Hesaplama için değerleri gir.",local:"Hesaplamalar tarayıcında yapılır.",birth:"Doğum tarihi",asOf:"Hangi tarihe göre?",yearsLabel:"Yıl",monthsLabel:"Ay",daysLabel:"Gün",loanAmount:"Kredi tutarı",loanRate:"Aylık faiz oranı (%)",loanMonths:"Vade (ay)",monthlyPayment:"Aylık taksit",totalPayment:"Toplam geri ödeme",totalInterest:"Toplam faiz",startTime:"Başlangıç saati",endTime:"Bitiş saati",hours:"Saat",minutes:"Dakika",businessDays:"İş günü",calendarDays:"Takvim günü"}
};
const frequencies={annual:1,quarterly:4,monthly:12,daily:365};
const parseNumber=(value:string)=>value.trim()===""?NaN:Number(value);
function Field({label,value,onChange,min=0,step="any"}:{label:string;value:string;onChange:(v:string)=>void;min?:number;step?:string}) {
 return <label className="calc-field"><span>{label}</span><input type="number" min={min} step={step} value={value} onChange={e=>onChange(e.target.value)} /></label>;
}
function Result({label,value,primary=false}:{label:string;value:string;primary?:boolean}) {
 return <div className={primary?"calc-result calc-result-primary":"calc-result"}><span>{label}</span><strong>{value}</strong></div>;
}
export function CalculatorWorkspace({slug,locale}:Props) {
 const t=labels[locale];
 const [a,setA]=useState(slug==="percentage-calculator"?"15":slug==="tip-calculator"?"100":"100"); const [b,setB]=useState(slug==="percentage-calculator"?"100":slug==="discount-calculator"?"10":slug==="tip-calculator"?"10":slug==="compound-interest-calculator"?"5":""); const [c,setC]=useState("net");
 const [people,setPeople]=useState("2"); const [start,setStart]=useState(""); const [end,setEnd]=useState("");
 const [years,setYears]=useState("5"); const [frequency,setFrequency]=useState<keyof typeof frequencies>("monthly"); const [birth,setBirth]=useState(""); const [asOf,setAsOf]=useState(new Date().toISOString().slice(0,10)); const [loanMonths,setLoanMonths]=useState("12"); const [startTime,setStartTime]=useState("09:00"); const [endTime,setEndTime]=useState("17:00");
 const fmt=(n:number)=>Number.isFinite(n)?new Intl.NumberFormat(locale==="tr"?"tr-TR":"en-US",{maximumFractionDigits:2,minimumFractionDigits:2}).format(n):"—";
 const data=useMemo<{valid:boolean;items:[string,number][]}>(()=>{
  const x=parseNumber(a), y=parseNumber(b), p=parseNumber(people);
  if(slug==="percentage-calculator") return {valid:Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0,items:[["ofValue",x*y/100]]};
  if(slug==="discount-calculator") return {valid:Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0&&y<=100,items:[["savings",x*y/100],["finalPrice",x*(1-y/100)]]};
  if(slug==="vat-calculator") {
    const vatRate=parseNumber(b);
    if(c==="gross") {const net=x/(1+vatRate/100);return {valid:Number.isFinite(x)&&Number.isFinite(vatRate)&&vatRate>=0&&x>=0,items:[["vatAmount",x-net],["net",net]]};}
    return {valid:Number.isFinite(x)&&Number.isFinite(vatRate)&&vatRate>=0&&x>=0,items:[["vatAmount",x*vatRate/100],["total",x*(1+vatRate/100)]]};
  }
  if(slug==="tip-calculator") return {valid:Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(p)&&x>=0&&y>=0&&p>=1&&Number.isInteger(p),items:[["tipAmount",x*y/100],["total",x*(1+y/100)],["perPerson",x*(1+y/100)/p]]};
  if(slug==="date-difference-calculator") {const d1=Date.parse(start+"T00:00:00Z"),d2=Date.parse(end+"T00:00:00Z");return {valid:Number.isFinite(d1)&&Number.isFinite(d2),items:[["days",Math.abs(d2-d1)/86400000]]};}
  if(slug==="compound-interest-calculator") {const n=frequencies[frequency],periods=n*parseNumber(years),rate=parseNumber(b)/100;const completedPeriods=Math.floor(periods);const total=x*Math.pow(1+rate/n,completedPeriods);return {valid:Number.isFinite(x)&&Number.isFinite(rate)&&Number.isFinite(periods)&&x>=0&&rate>=0&&periods>=0,items:[["finalAmount",total],["interest",total-x]]};}
  if(slug==="loan-calculator") {const rate=parseNumber(b)/100,months=parseNumber(loanMonths);const payment=rate===0?x/months:x*rate/(1-Math.pow(1+rate,-months));const total=payment*months;return {valid:Number.isFinite(x)&&Number.isFinite(rate)&&Number.isFinite(months)&&x>0&&rate>=0&&months>0&&Number.isInteger(months),items:[["monthlyPayment",payment],["totalPayment",total],["totalInterest",total-x]]};}
  if(slug==="age-calculator") {if(!birth||!asOf)return {valid:false,items:[]};const born=new Date(birth+"T00:00:00Z"),to=new Date(asOf+"T00:00:00Z");if(born>to)return {valid:false,items:[]};let y=to.getUTCFullYear()-born.getUTCFullYear(),m=to.getUTCMonth()-born.getUTCMonth(),d=to.getUTCDate()-born.getUTCDate();if(d<0){m--;d+=new Date(Date.UTC(to.getUTCFullYear(),to.getUTCMonth(),0)).getUTCDate();}if(m<0){y--;m+=12;}return {valid:true,items:[["yearsLabel",y],["monthsLabel",m],["daysLabel",d]]};}
  if(slug==="business-days-calculator") {if(!start||!end)return {valid:false,items:[]};const from=Date.parse(start+"T00:00:00Z"),to=Date.parse(end+"T00:00:00Z");if(!Number.isFinite(from)||!Number.isFinite(to))return {valid:false,items:[]};let count=0;for(let d=Math.min(from,to);d<=Math.max(from,to);d+=86400000){const day=new Date(d).getUTCDay();if(day!==0&&day!==6)count++;}return {valid:true,items:[["businessDays",count],["calendarDays",Math.abs(to-from)/86400000+1]]};}
  if(slug==="time-duration-calculator") {const parse=(v:string)=>{const [h,m]=v.split(":").map(Number);return h*60+m;};let mins=parse(endTime)-parse(startTime);if(mins<0)mins+=1440;return {valid:true,items:[["hours",Math.floor(mins/60)],["minutes",mins%60]]};}
  return {valid:false,items:[]};
 },[slug,a,b,c,people,start,end,years,frequency,birth,asOf,loanMonths,startTime,endTime]);
 const field=(key:string)=>t[key as keyof typeof t]??key;
 return <div className="workspace-card calculator-card">
  <div className="calc-fields">
   {slug==="percentage-calculator"?<><Field label={t.second+" (%)"} value={a} onChange={setA}/><Field label={t.base} value={b} onChange={setB}/></>:null}
   {slug==="discount-calculator"?<><Field label={t.price} value={a} onChange={setA}/><Field label={t.discount} value={b} onChange={setB}/></>:null}
   {slug==="vat-calculator"?<><Field label={c==="gross"?t.gross:t.net} value={a} onChange={setA}/><Field label={t.rate} value={b} onChange={setB}/><label className="calc-field"><span>{t.result}</span><select value={c} onChange={e=>setC(e.target.value)}><option value="net">{locale==="tr"?"KDV ekle":"Add VAT"}</option><option value="gross">{locale==="tr"?"KDV ayır":"Extract VAT"}</option></select></label></>:null}
   {slug==="tip-calculator"?<><Field label={t.bill} value={a} onChange={setA}/><Field label={t.tip} value={b} onChange={setB}/><Field label={t.people} value={people} onChange={setPeople} min={1} step="1"/></>:null}
   {slug==="date-difference-calculator"?<><label className="calc-field"><span>{t.start}</span><input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label className="calc-field"><span>{t.end}</span><input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></label></>:null}
   {slug==="compound-interest-calculator"?<><Field label={t.principal} value={a} onChange={setA}/><Field label={t.annualRate} value={b} onChange={setB}/><Field label={t.years} value={years} onChange={setYears}/><label className="calc-field"><span>{t.frequency}</span><select value={frequency} onChange={e=>setFrequency(e.target.value as keyof typeof frequencies)}><option value="annual">{t.annual}</option><option value="quarterly">{t.quarterly}</option><option value="monthly">{t.monthly}</option><option value="daily">{t.daily}</option></select></label></>:null}
   {slug==="age-calculator"?<><label className="calc-field"><span>{t.birth}</span><input type="date" value={birth} onChange={e=>setBirth(e.target.value)}/></label><label className="calc-field"><span>{t.asOf}</span><input type="date" value={asOf} onChange={e=>setAsOf(e.target.value)}/></label></>:null}
   {slug==="loan-calculator"?<><Field label={t.loanAmount} value={a} onChange={setA}/><Field label={t.loanRate} value={b} onChange={setB}/><Field label={t.loanMonths} value={loanMonths} onChange={setLoanMonths} min={1} step="1"/></>:null}
   {slug==="business-days-calculator"?<><label className="calc-field"><span>{t.start}</span><input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label className="calc-field"><span>{t.end}</span><input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></label></>:null}
   {slug==="time-duration-calculator"?<><label className="calc-field"><span>{t.startTime}</span><input type="time" value={startTime} onChange={e=>setStartTime(e.target.value)}/></label><label className="calc-field"><span>{t.endTime}</span><input type="time" value={endTime} onChange={e=>setEndTime(e.target.value)}/></label></>:null}
  </div>
  <div className="calc-output"><div className="calc-output-heading"><Calculator size={17}/><span>{t.result}</span></div>
   {!data.valid?<p className="calc-empty">{t.empty}</p>:data.items.map(([key,value],i)=><Result key={key} label={field(key)} value={fmt(value as number)} primary={i===data.items.length-1}/>)}
  </div>
  {slug==="compound-interest-calculator"?<p className="calc-assumption"><Info size={14}/>{t.assumptions}</p>:null}
  <p className="calc-local-note">{t.local}</p>
 </div>;
}
