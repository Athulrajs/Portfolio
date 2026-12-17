export default function About(){
    return (
        <section id="about" className="mx-auto flex min-h-[calc(100vh-4.5rem)] w-full max-w-3xl flex-col justify-center py-12">
            <p className="mb-3 text-base font-bold uppercase tracking-[.22em] text-lime-300">A little about me</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About me<span className="text-lime-300">.</span></h1>
            <p className="mt-6 text-lg leading-8 text-stone-400">
                Write a short introduction here:
            </p>
            <h3 className="mb-4 mt-12 text-lg font-semibold">Skills & tools</h3>
            <ul className="flex flex-wrap gap-3">
                {["React", "Django", "Python", "JavaScript"].map(skill => <li key={skill} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-stone-300">{skill}</li>)}
            </ul>
        </section>
    )
}
