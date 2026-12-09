import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { HardHat, Home, Factory, Building2, Phone, Mail, Construction, Hammer, MapPin, User, PencilRuler } from "lucide-react";
import { categories, projects as all, hero, company, type Category, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import logo from "@/assets/about/logo.png";
import founder from "@/assets/about/founder.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S B Constructions — Project Portfolio" },
      { name: "description", content: "Residential, commercial and industrial construction projects delivered by S B Constructions, Bengaluru." },
      { property: "og:title", content: "S B Constructions — Project Portfolio" },
      { property: "og:description", content: company.tagline },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projects = all.filter((p) => !p.ongoing);
const ongoing = all.filter((p) => p.ongoing);
const icons = { residential: Home, industrial: Factory, commercial: Building2 };
const navLinks = [["about", "About"], ["services", "Services"], ["ongoing", "Ongoing"], ["projects", "Projects"], ["contact", "Contact"]];

function Index() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = categories.filter((c) => filter === "all" || c.id === filter);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-steel text-steel-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-display text-xl uppercase tracking-wider">
            <HardHat className="h-7 w-7 text-primary" /> S B<span className="text-primary"> Constructions</span>
          </a>
          <nav className="hidden gap-6 font-display text-sm uppercase tracking-wider md:flex">
            {navLinks.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-primary">{label}</a>)}
          </nav>
        </div>
        <div className="hazard-stripe h-1.5" />
      </header>

      <section className="relative overflow-hidden bg-steel text-steel-foreground">
        <img src={hero} alt="Construction site with tower cranes at dusk" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-shade absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
          <p className="flex items-center gap-2 font-display text-sm uppercase tracking-[0.3em] text-primary"><Construction className="h-4 w-4" /> Bengaluru · 20+ years</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.05] md:text-7xl">{company.tagline}</h1>
          <p className="mt-6 max-w-xl text-lg opacity-85">Residential, commercial and industrial construction — from masonry and plumbing to electrical, fabrication and interiors.</p>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-primary/40 pt-6">
            {[["20+", "Years experience"], [`${projects.length}+`, "Projects delivered"], ["3", "Sectors"]].map(([n, l]) => (
              <div key={l}><div className="font-display text-3xl text-primary">{n}</div><div className="text-xs uppercase tracking-wider opacity-75">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-6 py-20 md:grid-cols-[1.4fr_1fr]">
        <div className="border-l-4 border-primary pl-5">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">About us</p>
          <h2 className="mt-1 text-4xl font-bold">{company.name}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{company.about}</p>
          <img src={logo} alt="S B Constructions logo" className="mx-auto mt-8 h-40 w-auto" />
        </div>
        <div className="flex flex-col items-center rounded-md border bg-card p-8 text-center shadow-sm">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">Meet the founder</p>
          <img src={founder} alt={company.founder.name} className="mt-4 h-44 w-44 rounded-full border-2 border-steel object-cover" />
          <div className="hazard-stripe mt-6 h-1.5 w-full" />
          <h3 className="mt-4 text-xl font-semibold">{company.founder.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{company.founder.bio}</p>
        </div>
      </section>

      <section id="services" className="blueprint-grid scroll-mt-24 bg-steel text-steel-foreground">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-4xl font-bold">Our Services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.services.map((s) => (
              <div key={s} className="flex items-center gap-3 rounded-sm border border-steel-foreground/15 p-5">
                <Hammer className="h-5 w-5 shrink-0 text-primary" /><span className="font-display uppercase tracking-wider">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ongoing" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-20">
        <div className="mb-8 border-l-4 border-primary pl-5">
          <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground"><Construction className="h-4 w-4" /> {ongoing.length} under construction</p>
          <h2 className="mt-1 text-4xl font-bold">Ongoing Projects</h2>
        </div>
        {categories.map((c) => {
          const list = ongoing.filter((p) => p.category === c.id);
          const withPhotos = list.filter((p) => p.photos.length > 0);
          const others = list.filter((p) => p.photos.length === 0);
          return list.length > 0 && (
            <div key={c.id} className="mb-10">
              <h3 className="mb-4 text-xl font-semibold">{c.label}</h3>
              {withPhotos.length > 0 && (
                <div className="mb-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {withPhotos.map((p) => <ProjectCard key={p.id} project={p} />)}
                </div>
              )}
              {others.length > 0 && <ProjectList list={others} />}
            </div>
          );
        })}
      </section>

      <div id="projects" className="sticky top-[76px] z-30 scroll-mt-24 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3">
          {(["all", ...categories.map((c) => c.id)] as const).map((id) => (
            <button key={id} onClick={() => setFilter(id)}
              className={`whitespace-nowrap rounded-sm px-4 py-2 font-display text-sm uppercase tracking-wider transition ${filter === id ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-muted"}`}>
              {id === "all" ? "All projects" : id}
            </button>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-6 py-16">
        {shown.map((c) => {
          const Icon = icons[c.id];
          const list = projects.filter((p) => p.category === c.id);
          const withPhotos = list.filter((p) => p.photos.length > 0);
          const others = list.filter((p) => p.photos.length === 0);
          return (
            <section key={c.id} id={c.id} className="mb-20 scroll-mt-40">
              <div className="mb-8 flex flex-col gap-4 border-l-4 border-primary pl-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="flex items-center gap-2 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground"><Icon className="h-4 w-4" /> {list.length} projects</p>
                  <h2 className="mt-1 text-4xl font-bold">{c.label}</h2>
                </div>
                <p className="max-w-md text-muted-foreground">{c.blurb}</p>
              </div>
              {withPhotos.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {withPhotos.map((p) => <ProjectCard key={p.id} project={p} />)}
                </div>
              )}
              {others.length > 0 && (
                <>
                  {withPhotos.length > 0 && <h3 className="mb-4 mt-12 text-xl font-semibold">Other completed projects</h3>}
                  <ProjectList list={others} />
                </>
              )}
            </section>
          );
        })}
      </main>

      <footer id="contact" className="blueprint-grid bg-steel text-steel-foreground">
        <div className="hazard-stripe h-2" />
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Have a project in mind?</h2>
            <p className="mt-3 max-w-md opacity-80">From foundation to finishing, our team is ready to build with you.</p>
          </div>
          <div className="space-y-3 md:text-right">
            <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-primary md:justify-end"><Phone className="h-4 w-4 text-primary" /> {company.phone}</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-primary md:justify-end"><Mail className="h-4 w-4 text-primary" /> {company.email}</a>
          </div>
        </div>
        <p className="border-t border-steel-foreground/10 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

function ProjectList({ list }: { list: Project[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (
        <li key={p.id} className="rounded-sm border bg-card p-4 shadow-sm">
          <p className="font-semibold">{p.title}</p>
          <div className="mt-2 space-y-1 text-sm text-muted-foreground">
            <p className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" />{p.location}</p>
            {p.client && <p className="flex items-center gap-1"><User className="h-3.5 w-3.5 shrink-0" />{p.client}</p>}
            {p.architect && <p className="flex items-center gap-1"><PencilRuler className="h-3.5 w-3.5 shrink-0" />{p.architect}</p>}
            {p.summary && <p>{p.summary}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
