import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="glass-panel rounded-3xl p-8 shadow-glow animate-reveal">
        <p className="mb-2 inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-700 dark:text-emerald-300">
          AI Wildlife Monitoring Platform
        </p>
        <h1 className="hero-title text-4xl font-extrabold sm:text-5xl">Spot Wildlife Instantly with YOLOv8 Intelligence</h1>
        <p className="mt-4 max-w-2xl text-slate-700 dark:text-slate-300">
          WildSight AI detects species from uploaded images, draws smart bounding boxes, and returns confidence-scored insights for researchers, rangers, and conservation teams.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/detect" className="rounded-full bg-emerald-600 px-5 py-2.5 font-medium text-white hover:bg-emerald-700">
            Start Detection
          </Link>
          <Link to="/about" className="rounded-full border border-slate-300 px-5 py-2.5 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">
            Learn More
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { title: "Fast Analysis", desc: "Optimized YOLOv8 model for wildlife species detection." },
          { title: "Visual Insight", desc: "Precise bounding boxes with confidence percentages." },
          { title: "Conservation Ready", desc: "Track history and export annotated results instantly." }
        ].map((item) => (
          <article key={item.title} className="glass-panel rounded-2xl p-5 animate-drift">
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.desc}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
