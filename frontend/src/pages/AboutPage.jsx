import { useMemo } from "react";

export default function AboutPage() {
  const stack = useMemo(
    () => ["React + Vite", "TailwindCSS", "FastAPI", "YOLOv8", "OpenCV", "Docker"],
    []
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="glass-panel rounded-3xl p-8">
        <h1 className="text-3xl font-bold">About This Project</h1>
        <p className="mt-4 text-slate-700 dark:text-slate-300">
          This application is built for AI-assisted wildlife monitoring. It runs object detection on uploaded images and returns structured results with labels, confidence, and coordinates for each detected species.
        </p>
        <h2 className="mt-8 text-xl font-semibold">Technology Stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span key={item} className="rounded-full bg-slate-200 px-3 py-1 text-sm dark:bg-slate-800">
              {item}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
