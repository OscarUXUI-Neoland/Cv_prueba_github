import { FormEvent, useState } from "react";

const ArrowUpRight = ({ className = "size-4" }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowDown = () => (
  <svg
    aria-hidden="true"
    className="size-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M12 5v14m0 0 6-6m-6 6-6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const projects = [
  {
    number: "01",
    title: "Nexo Finance",
    description:
      "Una nueva forma de entender tus finanzas. Rediseño integral de una app bancaria centrada en la claridad, el control y la confianza.",
    tags: ["UX Research", "Product Design", "Design System"],
    metric: "−32%",
    metricLabel: "tiempo por tarea",
    color: "from-[#c8dcf4] via-[#e4edf8] to-[#aac8e9]",
    accent: "#24558b",
    type: "finance",
  },
  {
    number: "02",
    title: "Marea Wellness",
    description:
      "Una experiencia de bienestar que se adapta al ritmo de cada persona, desde el primer contacto hasta la práctica diaria.",
    tags: ["UX Strategy", "UI Design", "Prototyping"],
    metric: "+48%",
    metricLabel: "activación",
    color: "from-[#d5dcd4] via-[#edf0e8] to-[#b9c8ba]",
    accent: "#42614a",
    type: "wellness",
  },
  {
    number: "03",
    title: "Atlas Culture",
    description:
      "Plataforma editorial para descubrir cultura local a través de historias, lugares y una navegación que invita a explorar.",
    tags: ["Art Direction", "UX/UI Design", "Interaction"],
    metric: "2.4×",
    metricLabel: "más exploración",
    color: "from-[#d8d6e9] via-[#eeedf5] to-[#c0bddc]",
    accent: "#51497a",
    type: "culture",
  },
];

function ProjectVisual({ project }: { project: (typeof projects)[number] }) {
  return (
    <div
      className={`relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${project.color} p-6 sm:min-h-[450px] sm:p-10`}
    >
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_25%_25%,white_0,transparent_35%)]" />
      <div className="absolute right-6 top-6 rounded-full bg-white/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-700 backdrop-blur-md">
        Case study
      </div>

      <div className="absolute -bottom-16 left-1/2 w-[76%] -translate-x-1/2 rounded-[2.25rem] border-[7px] border-slate-900 bg-slate-900 p-1 shadow-2xl shadow-slate-700/20 sm:w-[64%]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.65rem] bg-[#f8fafc]">
          <div className="flex h-11 items-center justify-between border-b border-slate-200/70 px-5">
            <span className="text-[10px] font-bold tracking-tight" style={{ color: project.accent }}>
              {project.title.split(" ")[0].toUpperCase()}
            </span>
            <span className="size-5 rounded-full bg-slate-200" />
          </div>
          {project.type === "finance" && (
            <div className="p-5">
              <p className="text-[9px] text-slate-400">Balance disponible</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-800">€ 12.840,60</p>
              <div className="mt-5 h-32 rounded-2xl bg-[#24558b] p-4 text-white">
                <div className="flex justify-between text-[8px] opacity-70"><span>Este mes</span><span>•••</span></div>
                <div className="mt-6 flex h-12 items-end gap-1.5">
                  {[42, 65, 48, 78, 56, 92, 70].map((height) => (
                    <span key={height} className="flex-1 rounded-t-sm bg-white/70" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="h-16 rounded-xl bg-slate-100" />
                <div className="h-16 rounded-xl bg-slate-100" />
              </div>
            </div>
          )}
          {project.type === "wellness" && (
            <div className="p-5 text-center">
              <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-slate-400">Tu momento</p>
              <p className="mt-2 text-xl font-medium text-slate-800">Respira y vuelve<br />al presente.</p>
              <div className="mx-auto mt-6 flex aspect-square w-32 items-center justify-center rounded-full border border-[#91aa96] bg-[#dce6db]">
                <div className="flex size-20 items-center justify-center rounded-full bg-[#6f9177] text-xs text-white shadow-lg shadow-green-900/15">10:00</div>
              </div>
              <button className="mt-6 w-full rounded-full bg-[#42614a] py-3 text-[10px] text-white">Comenzar sesión</button>
            </div>
          )}
          {project.type === "culture" && (
            <div className="p-4">
              <div className="h-40 rounded-xl bg-gradient-to-br from-[#635b8e] to-[#b5add1] p-4 text-white">
                <p className="text-[8px] uppercase tracking-widest opacity-70">Historias locales</p>
                <p className="mt-12 text-xl font-medium leading-tight">La ciudad que<br />no siempre vemos</p>
              </div>
              <p className="mt-5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Cerca de ti</p>
              <div className="mt-3 flex gap-3">
                <div className="h-24 flex-1 rounded-xl bg-[#d9d2c8]" />
                <div className="h-24 flex-1 rounded-xl bg-[#ccd8df]" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-[#152033]">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/[0.06] bg-[#f6f8fb]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#inicio" className="text-sm font-semibold tracking-tight">MG<span className="text-[#4a78a8]">.</span></a>
          <div className="hidden items-center gap-8 text-[13px] text-slate-600 md:flex">
            <a className="transition-colors hover:text-slate-950" href="#sobre-mi">Sobre mí</a>
            <a className="transition-colors hover:text-slate-950" href="#proyectos">Proyectos</a>
            <a className="transition-colors hover:text-slate-950" href="#contacto">Contacto</a>
          </div>
          <a href="#contacto" className="hidden items-center gap-2 rounded-full bg-[#18243a] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#2a3b57] md:flex">
            Hablemos <ArrowUpRight />
          </a>
          <button
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="relative size-9 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`absolute left-2 top-[13px] h-px w-5 bg-current transition ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`absolute left-2 top-[23px] h-px w-5 bg-current transition ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-slate-900/[0.06] bg-[#f6f8fb] px-5 py-5 md:hidden">
            {["Sobre mí", "Proyectos", "Contacto"].map((item) => (
              <a key={item} onClick={() => setMenuOpen(false)} className="block border-b border-slate-200 py-3 text-sm" href={`#${item === "Sobre mí" ? "sobre-mi" : item.toLowerCase()}`}>{item}</a>
            ))}
          </div>
        )}
      </nav>

      <section id="inicio" className="relative mx-auto flex min-h-[94vh] max-w-[1280px] flex-col justify-center px-5 pb-12 pt-28 sm:px-8 lg:px-12">
        <div className="pointer-events-none absolute right-[-20%] top-20 size-[520px] rounded-full bg-[#dce8f7]/70 blur-3xl" />
        <div className="relative grid items-end gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="pb-2">
            <div className="mb-7 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#58789d]">
              <span className="size-2 rounded-full bg-[#68a0d7] shadow-[0_0_0_5px_rgba(104,160,215,.13)]" />
              Disponible para nuevos proyectos
            </div>
            <h1 className="max-w-4xl text-[clamp(3.5rem,8vw,7.8rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-[#172238]">
              Diseño con<br /><span className="text-[#7c91aa]">sentido.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-500 sm:text-xl">
              Soy Marina, UX/UI Designer. Transformo problemas complejos en experiencias digitales claras, humanas y memorables.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#proyectos" className="flex items-center gap-3 rounded-full bg-[#18243a] px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#293b59]">
                Ver proyectos <ArrowDown />
              </a>
              <a href="#sobre-mi" className="rounded-full border border-slate-300 bg-white/50 px-6 py-3.5 text-sm font-medium transition hover:bg-white">Conóceme</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="aspect-[1/1.08] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#cdddf0] via-[#edf3f9] to-[#b4cce4] p-6 shadow-[0_35px_80px_rgba(49,79,116,.16)] sm:p-10">
              <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-white/80 bg-white/45 backdrop-blur-sm">
                <div className="absolute left-[12%] top-[12%] w-[76%] rounded-3xl bg-white p-5 shadow-xl shadow-slate-500/10">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-20 rounded-full bg-slate-200" />
                    <div className="size-7 rounded-full bg-[#dbe7f3]" />
                  </div>
                  <div className="mt-7 text-4xl font-semibold tracking-tight text-[#1b2c44]">Crear claridad.</div>
                  <div className="mt-4 h-2 w-4/5 rounded-full bg-slate-100" />
                  <div className="mt-2 h-2 w-3/5 rounded-full bg-slate-100" />
                  <div className="mt-8 grid grid-cols-3 gap-2">
                    <div className="h-20 rounded-xl bg-[#d9e7f4]" />
                    <div className="h-20 rounded-xl bg-[#a9c5df]" />
                    <div className="h-20 rounded-xl bg-[#6388ae]" />
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-5 h-44 w-56 rotate-[-5deg] rounded-3xl bg-[#223a5a] p-5 text-white shadow-2xl">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">Design principle 01</span>
                  <p className="mt-6 text-xl leading-tight">Menos ruido.<br />Más intención.</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white bg-white/85 px-5 py-4 shadow-xl shadow-slate-500/10 backdrop-blur-xl sm:-left-10">
              <p className="text-2xl font-semibold tracking-tight">5+</p>
              <p className="text-xs text-slate-500">años diseñando</p>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="bg-[#172238] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="section-label text-[#91b6db]">01 — Sobre mí</p>
              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">Diseño para las personas, no para las pantallas.</h2>
            </div>
            <div>
              <p className="text-xl leading-relaxed text-slate-300 sm:text-2xl">
                Me interesa entender el porqué antes de decidir el cómo. Combino investigación, estrategia y diseño visual para crear productos que resuelven necesidades reales.
              </p>
              <p className="mt-6 max-w-2xl leading-relaxed text-slate-400">
                Trabajo de principio a fin: desde escuchar a usuarios y ordenar hallazgos, hasta construir prototipos, sistemas visuales y acompañar al equipo durante el desarrollo.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
                {["UX Research", "Product Strategy", "UI Design", "Prototyping", "Design Systems", "Usability Testing"].map((skill) => (
                  <div key={skill} className="border-t border-white/15 pt-3 text-sm text-slate-300">{skill}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-24 border-t border-white/10 pt-12">
            <p className="section-label text-[#91b6db]">Formación & experiencia</p>
            <div className="mt-8">
              {[
                ["2022 — Actualidad", "Senior Product Designer", "Norte Studio · Madrid"],
                ["2020 — 2022", "UX/UI Designer", "Boreal Digital · Barcelona"],
                ["2019 — 2020", "Máster en Diseño de Experiencia", "ELISAVA · Barcelona"],
                ["2015 — 2019", "Grado en Diseño", "Universidad Complutense · Madrid"],
              ].map(([year, title, place]) => (
                <div key={year} className="grid gap-2 border-b border-white/10 py-7 sm:grid-cols-[.8fr_1.2fr_1fr] sm:items-center">
                  <span className="text-xs uppercase tracking-wider text-slate-500">{year}</span>
                  <span className="text-lg font-medium">{title}</span>
                  <span className="text-sm text-slate-400 sm:text-right">{place}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proyectos" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:mb-24 sm:flex-row sm:items-end">
            <div>
              <p className="section-label text-[#58789d]">02 — Proyectos seleccionados</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Trabajo reciente.</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500">Una selección de productos digitales creados desde la investigación hasta el detalle final.</p>
          </div>
          <div className="space-y-28 sm:space-y-36">
            {projects.map((project, index) => (
              <article key={project.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <div className={index % 2 ? "lg:order-2" : ""}><ProjectVisual project={project} /></div>
                <div className={index % 2 ? "lg:order-1" : ""}>
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#6f8ead]">{project.number}</span>
                  <h3 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{project.title}</h3>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">{project.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500">{tag}</span>)}
                  </div>
                  <div className="mt-9 flex items-end gap-8 border-t border-slate-200 pt-7">
                    <div><p className="text-3xl font-semibold tracking-tight">{project.metric}</p><p className="mt-1 text-xs text-slate-400">{project.metricLabel}</p></div>
                    <button className="ml-auto flex size-12 items-center justify-center rounded-full border border-slate-300 transition hover:bg-[#172238] hover:text-white" aria-label={`Ver caso de ${project.title}`}><ArrowUpRight className="size-5" /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="rounded-[2rem] bg-[#dbe8f5] px-5 py-20 sm:rounded-[2.75rem] sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1180px]">
            <div className="max-w-3xl">
              <p className="section-label text-[#58789d]">03 — Contacto</p>
              <h2 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] sm:text-7xl">¿Creamos algo<br />con sentido?</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">Cuéntame qué tienes en mente. Te responderé en menos de 48 horas para ver cómo podemos trabajar juntos.</p>
            </div>
            <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_.75fr] lg:gap-24">
              <form onSubmit={submitForm} className="rounded-[1.75rem] bg-white/75 p-6 shadow-sm backdrop-blur sm:p-9">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="form-field">Nombre<input required name="name" placeholder="Tu nombre" /></label>
                  <label className="form-field">Email<input required type="email" name="email" placeholder="hola@email.com" /></label>
                </div>
                <label className="form-field mt-7">¿En qué puedo ayudarte?<select required defaultValue=""><option value="" disabled>Selecciona una opción</option><option>Diseño de producto</option><option>UX Research</option><option>Consultoría</option><option>Otro</option></select></label>
                <label className="form-field mt-7">Cuéntame sobre el proyecto<textarea required name="message" rows={4} placeholder="Un poco de contexto, objetivos, tiempos..." /></label>
                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button className="flex items-center justify-center gap-3 rounded-full bg-[#18243a] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#2a3b57]" type="submit">Enviar mensaje <ArrowUpRight /></button>
                  {sent && <p role="status" className="text-sm font-medium text-[#42614a]">Gracias. Tu mensaje está listo.</p>}
                </div>
              </form>
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#58789d]">También puedes encontrarme en</p>
                  <div className="mt-6 space-y-4">
                    <a className="contact-link" href="mailto:hola@marinagarcia.design">hola@marinagarcia.design <ArrowUpRight /></a>
                    <a className="contact-link" href="#">LinkedIn <ArrowUpRight /></a>
                    <a className="contact-link" href="#">Behance <ArrowUpRight /></a>
                  </div>
                </div>
                <div className="mt-16 border-t border-[#9eb6ce] pt-6 text-sm text-slate-600">
                  <p>Madrid, España</p>
                  <p className="mt-1">Disponible en remoto · CET</p>
                </div>
              </div>
            </div>
            <footer className="mt-24 flex flex-col gap-3 border-t border-[#b2c7dc] pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
              <p>© 2025 Marina García. Diseñado con intención.</p>
              <a href="#inicio" className="flex items-center gap-2 hover:text-slate-900">Volver arriba <span aria-hidden="true">↑</span></a>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
