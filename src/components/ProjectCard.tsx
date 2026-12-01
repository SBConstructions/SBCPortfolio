import { useState, useEffect } from "react";
import { Images, MapPin, User, PencilRuler, X, ChevronLeft, ChevronRight, HardHat } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <article className="group relative flex flex-col overflow-hidden rounded-md border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
        <div className="hazard-stripe h-1.5 w-full" />
        <button onClick={() => setOpen(true)} className="relative aspect-[4/3] overflow-hidden" aria-label={`View photos of ${project.title}`}>
          <img src={project.photos[0]} alt={project.title} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-sm bg-steel px-2 py-1 font-display text-xs uppercase tracking-wider text-primary">
            {project.category}
          </span>
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-sm bg-overlay px-2 py-1 text-xs text-steel-foreground">
            <Images className="h-3.5 w-3.5" /> {project.photos.length}
          </span>
        </button>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{project.location}</span>
            {project.client && <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" />{project.client}</span>}
            {project.architect && <span className="flex items-center gap-1"><PencilRuler className="h-3.5 w-3.5" />{project.architect}</span>}
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <button onClick={() => setOpen(true)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-steel px-4 py-2.5 font-display text-sm uppercase tracking-wider text-steel-foreground transition hover:bg-primary hover:text-primary-foreground">
            <Images className="h-4 w-4" /> {project.photos.length > 1 ? "View more photos" : "View photo"}
          </button>
        </div>
      </article>
      {open && <Gallery project={project} onClose={() => setOpen(false)} />}
    </>
  );
}

function Gallery({ project, onClose }: { project: Project; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = project.photos.length;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((v) => (v + 1) % n);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [n, onClose]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-overlay p-4 text-steel-foreground animate-in fade-in" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between py-2" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3">
          <HardHat className="h-6 w-6 text-primary" />
          <div>
            <h3 className="text-lg">{project.title}</h3>
            <p className="text-xs opacity-70">{project.location} · Photo {i + 1} of {n}</p>
          </div>
        </div>
        <button onClick={onClose} aria-label="Close" className="rounded-sm p-2 hover:bg-primary hover:text-primary-foreground"><X /></button>
      </div>
      <div className="relative mx-auto flex w-full max-w-5xl flex-1 items-center" onClick={(e) => e.stopPropagation()}>
        <img src={project.photos[i]} alt={`${project.title} photo ${i + 1}`} className="max-h-[70vh] w-full rounded-sm object-contain" />
        <button onClick={() => setI((i - 1 + n) % n)} aria-label="Previous" className="absolute left-2 rounded-sm bg-steel p-2 hover:bg-primary hover:text-primary-foreground"><ChevronLeft /></button>
        <button onClick={() => setI((i + 1) % n)} aria-label="Next" className="absolute right-2 rounded-sm bg-steel p-2 hover:bg-primary hover:text-primary-foreground"><ChevronRight /></button>
      </div>
      <div className="mx-auto mt-4 flex max-w-full gap-2 overflow-x-auto" onClick={(e) => e.stopPropagation()}>
        {project.photos.map((p, idx) => (
          <button key={idx} onClick={() => setI(idx)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-sm border-2 ${idx === i ? "border-primary" : "border-transparent opacity-60"}`}>
            <img src={p} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
