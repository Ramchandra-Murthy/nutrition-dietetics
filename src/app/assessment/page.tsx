"use client";

import Link from "next/link";
import { useState } from "react";

const field = "mt-2 w-full rounded-xl border border-[#dce5dc] bg-white px-3.5 py-3 text-sm text-[#263b2d] outline-none focus:border-[#6b9874]";
const label = "text-sm font-semibold text-[#3d5142]";
const section = "rounded-3xl border border-[#e4ebe3] bg-white p-6 md:p-8";

export default function AssessmentPage() {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<Record<string,string>>({});
  const update = (key: string, value: string) => { setForm(prev => ({...prev, [key]: value})); setSaved(false); };
  const input = (key: string, title: string, placeholder = "", type = "text") => <label className={label}>{title}<input className={field} type={type} placeholder={placeholder} value={form[key] ?? ""} onChange={e=>update(key,e.target.value)} /></label>;
  const area = (key: string, title: string, placeholder = "") => <label className={label}>{title}<textarea className={field} rows={3} placeholder={placeholder} value={form[key] ?? ""} onChange={e=>update(key,e.target.value)} /></label>;
  const select = (key: string, title: string, options: string[]) => <label className={label}>{title}<select className={field} value={form[key] ?? ""} onChange={e=>update(key,e.target.value)}><option value="">Select</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>;

  return <main className="min-h-screen bg-[#f6f8f5]">
    <header className="border-b border-[#e4eae3] bg-white"><div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5"><Link href="/" className="font-bold tracking-wide text-[#294633]">✳ NUTRITION & DIETETICS</Link><Link href="/" className="text-sm text-[#607366]">← Dashboard</Link></div></header>
    <div className="mx-auto max-w-5xl px-5 py-10 md:py-14">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-[#719078]">AI Dietitian · First consultation</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#254531]">Comprehensive Dietary Lifestyle Assessment</h1>
      <p className="mt-4 max-w-3xl leading-7 text-[#718076]">Record the client's complete daily routine, from waking until bedtime. Include foods, quantities, drinks, cooking fats, supplements and medicines. This first version is a data-entry prototype; it does not calculate nutrients or create a clinical diet plan.</p>
      <div className="mt-8 rounded-2xl border border-[#dce8dc] bg-[#edf4ed] p-4 text-sm leading-6 text-[#45634b]"><strong>Privacy note:</strong> Do not enter highly sensitive medical details into this prototype. Entries are held only in the current browser page and are not saved to a database.</div>
      <div className="mt-8 space-y-6">
        <section className={section}><h2 className="text-xl font-semibold text-[#2d4a35]">1. Client profile</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{input("clientName","Client name or code","Optional identifier")}{input("assessmentDate","Assessment date","","date")}{input("age","Age (years)","")}{select("sex","Sex",["Female","Male","Prefer not to say"])}{input("height","Height (cm)","e.g. 165","number")}{input("weight","Current weight (kg)","e.g. 72","number")}{input("waist","Waist circumference (cm)","Optional","number")}{select("goal","Primary goal",["Weight management","Improve eating habits","Sports nutrition","General wellness","Clinical nutrition support","Other"])}</div></section>
        <section className={section}><h2 className="text-xl font-semibold text-[#2d4a35]">2. Daily routine and meals</h2><p className="mt-2 text-sm text-[#78857a]">Record what is actually consumed, not what the client intends to eat.</p><div className="mt-5 space-y-5">
          {[
            ["wake","Wake-up routine","Time, water, lemon water, tea/coffee, honey, other drinks, medicines or supplements."],
            ["early","Early morning / pre-breakfast","Nuts, soaked foods, fruit, exercise drinks, snacks and quantities."],
            ["breakfast","Breakfast","Foods, portion sizes, ingredients, cooking method, oil/ghee/butter, beverages and sugar."],
            ["midmorning","Mid-morning","Fruit, juice, snacks, packaged foods, beverages and quantities."],
            ["lunch","Lunch","Rice/roti/bhakri/millets, dal, vegetables, salad, curd, eggs/meat/fish and portions."],
            ["afternoon","Afternoon","Tea/coffee, sugar, biscuits, snacks, sweets and quantities."],
            ["evening","Evening","Farsan/namkeen, street food, fruit, drinks, exercise and snacks."],
            ["dinner","Dinner","Foods, portions, cooking methods, fats, beverages and meal time."],
            ["bedtime","After dinner / before bed","Milk, drinks, desserts, snacks, supplements, medicines and bedtime."]
          ].map(([key,title,hint])=><div key={key}><label className={label}>{title}<span className="mt-1 block text-xs font-normal text-[#89958b]">{hint}</span><textarea className={field} rows={3} value={form[key] ?? ""} onChange={e=>update(key,e.target.value)} placeholder="Enter foods, amounts and timing..." /></label></div>)}
        </div></section>
        <section className={section}><h2 className="text-xl font-semibold text-[#2d4a35]">3. Cooking oil and fats</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{select("oilType","Main cooking oil",["Sunflower","Groundnut","Mustard","Rice bran","Soybean","Sesame","Coconut","Olive","Mixed oils","Other"])}{input("oilMonthly","Total household oil used per month","e.g. 3 litres")}{input("householdSize","Number of people sharing household food","e.g. 4","number")}{input("oilOther","Other fats and approximate use","Ghee, butter, coconut oil, vanaspati...")}</div><div className="mt-4 grid gap-4 md:grid-cols-2">{area("oilCooking","Cooking practices","Tadka, shallow/deep frying, oil added during cooking...")}{area("oilReuse","Frying and reuse","How often is food fried? Is leftover oil reused?")}{area("outsideFood","Food eaten outside","Restaurant, takeaway and street food frequency.")}</div><p className="mt-3 text-xs leading-5 text-[#849087]">Household oil divided by household members is only an allocation estimate, not a measurement of an individual's intake.</p></section>
        <section className={section}><h2 className="text-xl font-semibold text-[#2d4a35]">4. Supplements and medicines</h2><p className="mt-2 text-sm text-[#78857a]">Record each product separately, including the exact label strength and dose where known.</p><div className="mt-5 grid gap-4 md:grid-cols-2">{area("supplements","Vitamins, minerals and other supplements","Product/brand, strength, dose, timing, frequency, duration, reason and prescriber.")}{area("medicines","Prescription and over-the-counter medicines","Name, dose, timing and prescribing clinician, if known.")}</div></section>
        <section className={section}><h2 className="text-xl font-semibold text-[#2d4a35]">5. Lifestyle, health and preferences</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{input("water","Daily water intake","e.g. 2 litres")}{input("teaCoffee","Tea / coffee per day","e.g. 2 cups")}{input("activity","Physical activity and occupation","Walking, exercise, sitting hours...")}{input("sleep","Sleep timing and quality","Bedtime, wake time, sleep quality")}{input("allergies","Food allergies / intolerances","")}{input("conditions","Relevant health conditions","Only information appropriate to share")}{input("medHistory","Other relevant medical history","")}{input("foodPreference","Food preferences and restrictions","Vegetarian, non-vegetarian, religious/cultural, dislikes...")}</div><div className="mt-4">{area("weekend","Weekend, travel and social eating","How does the routine differ from weekdays?")}{area("otherNotes","Additional observations","Digestive symptoms, appetite, stress, emotional eating or other notes.")}</div></section>
        <div className="flex flex-wrap items-center gap-4"><button onClick={()=>setSaved(true)} className="rounded-full bg-[#245b43] px-7 py-3 font-semibold text-white hover:bg-[#194832]">Review entered information</button><button onClick={()=>{setForm({});setSaved(false);}} className="rounded-full border border-[#ccd9cd] bg-white px-6 py-3 text-sm font-semibold text-[#48634d]">Clear form</button></div>
        {saved && <section className="rounded-3xl border border-[#cbdccb] bg-white p-6"><h2 className="text-lg font-semibold text-[#2d4a35]">Entry review</h2><p className="mt-2 text-sm text-[#718076]">You have entered {Object.values(form).filter(v=>v.trim()).length} fields. This prototype has not transmitted or permanently saved the information.</p><pre className="mt-4 max-h-80 overflow-auto rounded-xl bg-[#f5f8f4] p-4 text-xs leading-5 text-[#435448]">{JSON.stringify(form,null,2)}</pre></section>}
      </div>
      <p className="mt-10 text-center text-xs text-[#89958b]">Prototype only · Not a medical device · Professional assessment and clinical review remain essential.</p>
    </div>
  </main>;
}
