import { useEffect, useState } from "react";
import api, { hasBackendApi } from "../api/client";

const DEFAULT_PROJECTS = [
  {
    id: "default-1",
    title: "Portfolio Website",
    desc: "React + Django portfolio with interactive 3D showcase and REST API.",
  },
  {
    id: "default-2",
    title: "Project Two",
    desc: "Short description of your second project.",
  },
  {
    id: "default-3",
    title: "Project Three",
    desc: "Short description of your third project.",
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);

  useEffect(() => {
    if (!hasBackendApi()) return;

    const controller = new AbortController();

    api
      .get("/projects/", { signal: controller.signal })
      .then(({ data }) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Keep fallback projects when the API is unavailable.
      });

    return () => controller.abort();
  }, []);

  return (
    <section id="projects" className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-center py-12">
      <p className="mb-3 text-base font-bold uppercase tracking-[.22em] text-lime-300">Selected work</p>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Projects<span className="text-lime-300">.</span></h1>
      <p className="mt-4 max-w-xl text-stone-400">A few things I've been building lately.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <div className="group min-h-56 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-lime-300/30 hover:bg-white/[0.05]" key={p.id ?? p.title}>
            <div className="mb-10 flex items-center justify-between">
              <span className="text-xs tracking-widest text-stone-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-stone-500 transition group-hover:text-lime-300">+</span>
            </div>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 leading-7 text-stone-400">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
