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

const DownloadIcon = () => (
  <svg
    aria-hidden="true"
    className="size-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const projects = [
  {
    number: "01",
    title: "Producto & transformación",
    description:
      "Diseño de experiencias digitales para apps híbridas, nativas, web responsive y PWA en Accenture, conectando objetivos de negocio y necesidades reales de usuario.",
    tags: ["UX Research", "Product Design", "Transformación digital"],
    metric: "End-to-end",
    metricLabel: "de research a entrega",
    color: "from-[#c8dcf4] via-[#e4edf8] to-[#aac8e9]",
    accent: "#24558b",
    type: "product",
  },
  {
    number: "02",
    title: "Design Systems & escala",
    description:
      "Creación y crecimiento del departamento de diseño digital de ICP, implantando cultura UX, procesos colaborativos y sistemas de diseño sostenibles.",
    tags: ["Design Systems", "UX Strategy", "Team Leadership"],
    metric: "Global",
    metricLabel: "alcance de negocio",
    color: "from-[#d5dcd4] via-[#edf0e8] to-[#b9c8ba]",
    accent: "#42614a",
    type: "system",
  },
  {
    number: "03",
    title: "UX/UI & IA aplicada",
    description:
      "Dirección académica y formación práctica en UX, UI, IxD, Customer Experience e inteligencia artificial aplicada a todo el proceso de diseño.",
    tags: ["Inteligencia Artificial", "UX/UI", "Learning by doing"],
    metric: "360º",
    metricLabel: "visión del diseño",
    color: "from-[#d8d6e9] via-[#eeedf5] to-[#c0bddc]",
    accent: "#51497a",
    type: "ai",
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
          {project.type === "product" && (
            <div className="p-5">
              <p className="text-[9px] text-slate-400">Experiencia digital</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-800">Research to product</p>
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
          {project.type === "system" && (
            <div className="p-5 text-center">
              <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-slate-400">Design system</p>
              <p className="mt-2 text-xl font-medium text-slate-800">Diseñar una vez.<br />Escalar siempre.</p>
              <div className="mx-auto mt-6 flex aspect-square w-32 items-center justify-center rounded-full border border-[#91aa96] bg-[#dce6db]">
                <div className="grid size-20 grid-cols-2 gap-1 rounded-2xl bg-[#6f9177] p-4 shadow-lg shadow-green-900/15">
                  <span className="rounded bg-white/90" /><span className="rounded-full bg-white/70" /><span className="col-span-2 rounded bg-white/50" />
                </div>
              </div>
              <button className="mt-6 w-full rounded-full bg-[#42614a] py-3 text-[10px] text-white">Ver componentes</button>
            </div>
          )}
          {project.type === "ai" && (
            <div className="p-4">
              <div className="h-40 rounded-xl bg-gradient-to-br from-[#635b8e] to-[#b5add1] p-4 text-white">
                <p className="text-[8px] uppercase tracking-widest opacity-70">AI-assisted design</p>
                <p className="mt-12 text-xl font-medium leading-tight">Investigar mejor.<br />Diseñar más lejos.</p>
              </div>
              <p className="mt-5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Nuevos workflows</p>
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
          <a href="#inicio" className="text-sm font-semibold tracking-tight">OO<span className="text-[#4a78a8]">.</span></a>
          <div className="hidden items-center gap-8 text-[13px] text-slate-600 md:flex">
            <a className="transition-colors hover:text-slate-950" href="#sobre-mi">Sobre mí</a>
            <a className="transition-colors hover:text-slate-950" href="#proyectos">Proyectos</a>
            <a className="transition-colors hover:text-slate-950" href="#contacto">Contacto</a>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <a
              href="/Oscar-Orosa-CV.pdf"
              download="Oscar-Orosa-CV.pdf"
              className="flex items-center gap-2 rounded-full border border-slate-300 bg-white/50 px-4 py-2 text-xs font-medium text-[#18243a] transition hover:border-slate-400 hover:bg-white"
            >
              Descargar mi CV <DownloadIcon />
            </a>
            <a href="#contacto" className="flex items-center gap-2 rounded-full bg-[#18243a] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#2a3b57]">
              Hablemos <ArrowUpRight />
            </a>
          </div>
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
            <a
              href="/Oscar-Orosa-CV.pdf"
              download="Oscar-Orosa-CV.pdf"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#18243a] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2a3b57]"
            >
              Descargar mi CV <DownloadIcon />
            </a>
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
            <h1 className="max-w-4xl text-[clamp(3.5rem,7vw,7.2rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-[#172238]">
              Óscar Orosa<span className="text-[#7c91aa]">.</span><br /><span className="text-[#7c91aa]">Diseño con visión.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-500 sm:text-xl">
              Lead UX/UI & Product Designer. Conecto estrategia, diseño, tecnología e IA para transformar problemas complejos en experiencias digitales útiles y escalables.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#proyectos" className="flex items-center gap-3 rounded-full bg-[#18243a] px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#293b59]">
                Ver proyectos <ArrowDown />
              </a>
              <a href="#sobre-mi" className="rounded-full border border-slate-300 bg-white/50 px-6 py-3.5 text-sm font-medium transition hover:bg-white">Conóceme</a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="aspect-[1/1.08] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#cdddf0] via-[#edf3f9] to-[#b4cce4] p-3 shadow-[0_35px_80px_rgba(49,79,116,.16)] sm:p-4">
              <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/80 bg-[#d6e2ee]">
                <img src="/oscar-orosa.png" alt="Retrato profesional de Óscar Orosa" className="h-full w-full object-cover object-center" />
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/30 bg-[#172238]/75 px-5 py-4 text-white backdrop-blur-md">
                  <div><p className="text-[10px] uppercase tracking-[0.18em] text-white/60">Actualmente</p><p className="mt-1 text-sm font-medium">Head Teacher & Director UX/UI/IA</p></div>
                  <span className="hidden rounded-full bg-white/10 px-3 py-1.5 text-xs sm:block">Neoland</span>
                </div>
              </div>
            </div>
            <div style={{ boxShadow: "none", backdropFilter: "none", width: "fit-content" }} className="absolute -bottom-5 -left-3 rounded-2xl border border-white bg-white/85 px-5 py-4 shadow-xl shadow-slate-500/10 backdrop-blur-xl sm:-left-10">
              <p className="text-2xl font-semibold tracking-tight">15+</p>
              <p className="text-xs text-slate-500">años de experiencia</p>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre-mi" className="bg-[#172238] py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-16 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <div>
              <p className="section-label text-[#91b6db]">01 — Sobre mí</p>
              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">Estrategia, diseño y liderazgo para crear valor real.</h2>
            </div>
            <div>
              <p className="text-xl leading-relaxed text-slate-300 sm:text-2xl">
                Soy un profesional especializado en User Experience, User Interface, Customer Experience, Product Design e inteligencia artificial aplicada al research.
              </p>
              <p className="mt-6 max-w-2xl leading-relaxed text-slate-400">
                Aporto una visión estratégica centrada en el usuario y el cliente, combinada con 15 años de gestión de proyectos, desarrollo de negocio y liderazgo de equipos multidisciplinares para impulsar la transformación digital.
              </p>
              <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
                {["UX/UI Design", "Product Design", "Customer Experience", "Inteligencia Artificial", "Design Systems", "Dirección de equipos"].map((skill) => (
                  <div key={skill} className="border-t border-white/15 pt-3 text-sm text-slate-300">{skill}</div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-24 border-t border-white/10 pt-12">
            <p className="section-label text-[#91b6db]">Experiencia profesional</p>
            <div className="mt-8">
              {[
                ["2023 — Actualidad", "Head Teacher & Director área UX/UI/IA", "Neoland"],
                ["2021 — 2023", "Head of Product & Experience (UX/UI/CX)", "ICP"],
                ["2019 — 2021", "Experience Design Specialist", "Accenture"],
                ["2007 — 2019", "Dirección y diseño UX/UI", "Movsoft · Questionity · Pixeline · Concept Home"],
              ].map(([year, title, place]) => (
                <div key={year} className="grid gap-2 border-b border-white/10 py-7 sm:grid-cols-[.8fr_1.2fr_1fr] sm:items-center">
                  <span className="text-xs uppercase tracking-wider text-slate-500">{year}</span>
                  <span className="text-lg font-medium">{title}</span>
                  <span className="text-sm text-slate-400 sm:text-right">{place}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-14 border-t border-white/10 pt-12 lg:grid-cols-2 lg:gap-24">
            <div>
              <p className="section-label text-[#91b6db]">Formación especializada</p>
              <div className="mt-7 space-y-6">
                {[
                  ["2024", "Máster en Inteligencia Artificial NoCode", "Udemy"],
                  ["2024", "IA Generativa aplicada: de cero a experto", "Udemy"],
                  ["2022", "Design System Specialist", "Figma.camp"],
                  ["2020", "Customer Experience Management", "CEMD · ESIC"],
                ].map(([year, title, school]) => (
                  <div key={title} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-white/10 pb-5">
                    <span className="text-xs text-slate-500">{year}</span>
                    <div><p className="font-medium">{title}</p><p className="mt-1 text-sm text-slate-400">{school}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="section-label text-[#91b6db]">Herramientas & capacidades</p>
              <p className="mt-7 text-lg leading-relaxed text-slate-300">
                Figma, Sketch, Framer, Adobe XD e InVision. Desarrollo front-end, arquitectura de información, prototipado, investigación de usuarios y gestión de proyectos end-to-end.
              </p>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Experiencia con clientes</p>
              <p className="mt-4 leading-relaxed text-slate-400">
                El Corte Inglés, Heineken, Caja Rural Cajamar, Carrefour, PC Componentes, Iberdrola, BBVA, CaixaBank y Orange.
              </p>
              <p className="mt-8 text-sm text-slate-400">PMI Project Management Ready</p>
            </div>
          </div>
        </div>
      </section>

      <section id="proyectos" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:mb-24 sm:flex-row sm:items-end">
            <div>
              <p className="section-label text-[#58789d]">02 — Áreas de impacto</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">Experiencia aplicada.</h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-500">Tres dimensiones de mi trabajo: crear producto, escalar equipos y aplicar nuevas tecnologías al diseño.</p>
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
                    <a href="https://oscarorosauxui.figma.site" target="_blank" rel="noreferrer" className="ml-auto flex size-12 items-center justify-center rounded-full border border-slate-300 transition hover:bg-[#172238] hover:text-white" aria-label={`Ver portfolio: ${project.title}`}><ArrowUpRight className="size-5" /></a>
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
                    <a className="contact-link" href="mailto:oscar.orosa@gmail.com">oscar.orosa@gmail.com <ArrowUpRight /></a>
                    <a className="contact-link" href="tel:+34666207816">666 207 816 <ArrowUpRight /></a>
                    <a className="contact-link" href="https://www.linkedin.com/in/oscar-orosa/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
                    <a className="contact-link" href="https://oscarorosauxui.figma.site" target="_blank" rel="noreferrer">Portfolio completo <ArrowUpRight /></a>
                  </div>
                </div>
                <div className="mt-16 border-t border-[#9eb6ce] pt-6 text-sm text-slate-600">
                  <p>Madrid, España</p>
                  <p className="mt-1">Disponible en remoto · CET</p>
                </div>
              </div>
            </div>
            <footer className="mt-24 flex flex-col gap-3 border-t border-[#b2c7dc] pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
              <p>© 2025 Óscar Orosa. Diseñado con intención.</p>
              <a href="#inicio" className="flex items-center gap-2 hover:text-slate-900">Volver arriba <span aria-hidden="true">↑</span></a>
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
