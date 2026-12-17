import { Link } from "react-router-dom";
import HeroLaptop from "../components/HeroLaptop";
import About from './About'
import Projects from "./Projects";
import Services from "./Services";
import Contact from "./Contact";

export default function Home(){
    return(
        <div className="space-y-0">
        <section id="home" className="relative flex min-h-[calc(100vh-7.5rem)] flex-col justify-center overflow-hidden rounded-[2rem] px-7 py-12 sm:px-14 lg:px-16">
            <div className="pointer-events-none absolute -right-24 top-1/2 hidden size-[28rem] -translate-y-1/2 rounded-full border border-lime-300/10 md:block" />
            <div className="pointer-events-none absolute -right-8 top-1/2 hidden size-[20rem] -translate-y-1/2 rounded-full border border-lime-300/10 md:block" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <p className="mb-7 flex items-center gap-2 text-base font-bold uppercase tracking-[.22em] text-lime-300"><span className="size-2 rounded-full bg-lime-300 shadow-[0_0_14px_#b1ff52]"/>Available for opportunities</p>
                    <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl">Hi, I'm <span className="text-lime-300">Athul</span><br/>I build for the web<span className="text-lime-300">.</span></h1>
                    <p className="mt-7 max-w-xl text-lg leading-8 text-stone-400">Full-stack developer building thoughtful digital experiences with React and Django.</p>
                    <div className="mt-10 flex flex-wrap gap-3">
                        <Link to="/#projects" className="rounded-full bg-lime-300 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-lime-200">View projects <span aria-hidden="true">+</span></Link>
                        <Link to="/#contact" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:border-white/40 hover:bg-white/5">Get in touch</Link>
                    </div>
                    <div className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/[0.08] pt-6 text-xs uppercase tracking-[.16em] text-stone-500"><span>React</span><span>Django</span><span>Javascript</span><span>Tailwindcss</span><span>Python</span></div>
                </div>
                <HeroLaptop />
            </div>
        </section>
        <About/>
        <Projects/>
        <Services/>
        <Contact/>
        </div>
    )
}
