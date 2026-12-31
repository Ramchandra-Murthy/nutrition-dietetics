import Link from "next/link";

const modules = [
  { number: "01", title: "Nutrition Knowledge Centre", desc: "Structured lessons, learning resources and assessments.", href: "#knowledge", tag: "Education" },
  { number: "02", title: "AI Dietitian", desc: "A guided nutrition journey built around assessment and evidence.", href: "/assessment", tag: "Dietary care" },
  { number: "03", title: "Food Intelligence", desc: "Explore foods, portions and nutrient information.", href: "#food", tag: "Food database" },
  { number: "04", title: "Adaptive Diet Courses", desc: "Review progress and evolve plans through supervised check-ins.", href: "#courses", tag: "Progress" },
  { number: "05", title: "Millets Nutrition Centre", desc: "A dedicated learning and food resource for Indian millets.", href: "#millets", tag: "Special collection" },
  { number: "06", title: "Professional Workspace", desc: "A future workspace for dietitians and nutrition professionals.", href: "#professionals", tag: "Professional" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-[#e4eae3] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#e7f1e8] text-xl">✳</span>
            <span><strong className="block text-sm tracking-wide">NUTRITION & DIETETICS</strong><small className="text-xs text-[#718076]">Learn · Assess · Improve</small></span>
          </Link>
          <nav className="hidden gap-7 text-sm text-[#526258] md:flex">
            <a href="#modules">Explore</a><a href="#approach">Our approach</a><a href="#millets">Millets</a>
          </nav>
          <Link href="/assessment" className="rounded-full bg-[#245b43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#194832]">Start assessment</Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-[1.1fr_.9fr] md:items-center md:py-24">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[.22em] text-[#66816d]">A practical approach to better nutrition</p>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight text-[#203b2c] md:text-6xl">Understand your food. <span className="text-[#719477]">Improve your health.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#637267]">A learning and dietary assessment platform bringing nutrition knowledge, Indian foods and guided diet planning together.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/assessment" className="rounded-full bg-[#245b43] px-6 py-3 font-semibold text-white">Begin dietary assessment →</Link>
            <a href="#modules" className="rounded-full border border-[#cbd8cc] bg-white px-6 py-3 font-semibold text-[#315540]">Explore the platform</a>
          </div>
          <p className="mt-5 text-xs text-[#87938a]">Early development version · Features will be added progressively</p>
        </div>
        <div className="relative rounded-[2rem] bg-[#e7efe5] p-5 md:p-8">
          <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between"><span className="text-sm font-semibold text-[#345640]">Your nutrition journey</span><span className="rounded-full bg-[#edf4ed] px-3 py-1 text-xs text-[#54765a]">Getting started</span></div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f5f8f3] p-4"><span className="text-2xl">🥗</span><p className="mt-3 text-sm font-semibold">Daily food record</p><p className="mt-1 text-xs text-[#78857a]">Meals, portions and habits</p></div>
              <div className="rounded-2xl bg-[#f5f8f3] p-4"><span className="text-2xl">🌾</span><p className="mt-3 text-sm font-semibold">Indian food focus</p><p className="mt-1 text-xs text-[#78857a]">Regional foods and millets</p></div>
              <div className="rounded-2xl bg-[#f5f8f3] p-4"><span className="text-2xl">📈</span><p className="mt-3 text-sm font-semibold">Progress reviews</p><p className="mt-1 text-xs text-[#78857a]">Track change over time</p></div>
              <div className="rounded-2xl bg-[#f5f8f3] p-4"><span className="text-2xl">🧑‍⚕️</span><p className="mt-3 text-sm font-semibold">Professional care</p><p className="mt-1 text-xs text-[#78857a]">Review and guidance</p></div>
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-[#315b43] p-5 text-white"><p className="text-xs uppercase tracking-widest text-[#c6dbc9]">Our principle</p><p className="mt-2 text-xl font-medium">Start with understanding the whole day, not just the calorie count.</p></div>
        </div>
      </section>

      <section id="modules" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#78917b]">Explore the platform</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">One connected nutrition ecosystem</h2>
          <p className="mt-3 max-w-2xl text-[#718076]">The modules below form our development roadmap. The dietary assessment is the first interactive feature.</p>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => <Link key={m.number} href={m.href} className="group rounded-3xl border border-[#e6ece5] bg-[#fbfcfa] p-6 transition hover:-translate-y-1 hover:border-[#b9cdbb] hover:shadow-sm"><div className="flex items-center justify-between"><span className="text-xs font-bold text-[#8ba18d]">{m.number}</span><span className="rounded-full bg-[#edf3ed] px-3 py-1 text-[11px] text-[#5d7c62]">{m.tag}</span></div><h3 className="mt-7 text-lg font-semibold text-[#294633]">{m.title}</h3><p className="mt-2 text-sm leading-6 text-[#748076]">{m.desc}</p><span className="mt-5 inline-block text-sm font-semibold text-[#3c714d]">Explore →</span></Link>)}
          </div>
        </div>
      </section>

      <section id="approach" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 rounded-[2rem] bg-[#eaf1e8] p-8 md:grid-cols-2 md:p-12">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#66816d]">The first milestone</p><h2 className="mt-3 text-3xl font-semibold text-[#254531]">A complete picture of everyday eating</h2><p className="mt-4 leading-7 text-[#647568]">We begin by recording what a person consumes from waking until bedtime: meals, snacks, beverages, cooking fats, supplements and medicines, alongside activity and lifestyle.</p></div>
          <div className="grid grid-cols-2 gap-3 text-sm">{["Meal timing & portions","Cooking oil & fats","Tea, coffee & beverages","Supplements & medicines","Activity & sleep","Health goals & history"].map(x=><div key={x} className="rounded-xl bg-white/80 p-4 font-medium text-[#3d5b44]">✓ {x}</div>)}</div>
        </div>
      </section>
      <footer className="border-t border-[#e4eae3] bg-white px-6 py-8 text-center text-xs text-[#89958b]">Nutrition & Dietetics · Early development build</footer>
    </main>
  );
}
