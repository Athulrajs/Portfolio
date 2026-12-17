const services = [
  { title: "Web Development", desc: "Responsive websites and web apps." },
  { title: "Backend APIs", desc: "REST APIs with Django and authentication." },
  { title: "UI Design", desc: "Clean, simple interfaces." },
];

export default function Services() {
  return (
    <section id="services" className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-center py-12">
      <p className="mb-3 text-base font-bold uppercase tracking-[.22em] text-lime-300">How I can help</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Services<span className="text-lime-300">.</span></h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {services.map((s, i) => (
          <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition hover:border-lime-300/30" key={s.title}>
            <span className="mb-12 block text-sm text-lime-300">0{i + 1}</span>
            <h3 className="text-xl font-semibold">{s.title}</h3>
            <p className="mt-3 leading-7 text-stone-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
