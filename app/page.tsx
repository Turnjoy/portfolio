import type { ReactNode } from "react";

const certifications = [
  "Mechanical Engineering Graduate",
  "Computer Science Student, ABUDLC",
  "Field Technician Experience",
  "Cyber Cafe Technical Operations",
  "Hardware Diagnostics and Repair",
  "Software Development Foundations",
];

const divisions = Array.from({ length: 10 }, (_, index) => index + 1);

function WrenchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.7 6.1a4.8 4.8 0 0 0 5.2 5.2l-8.8 8.8a3 3 0 0 1-4.2-4.2l8.8-8.8Z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.8 17.6h.01M16.5 4.5l3 3"
      />
    </svg>
  );
}

function PrinterIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 14h10v6H7zM17 11h.01"
      />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4M13 6l-2 12"
      />
    </svg>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#07090d] text-zinc-100">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(245,158,11,0.14),transparent_24%),radial-gradient(circle_at_45%_70%,rgba(59,130,246,0.11),transparent_30%)]" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 sm:px-10 lg:px-12">
        <nav className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-300">
              Akinmusere Temidayo Dickson
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Mechanical Engineering to Software Development
            </p>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {[
              ["Story", "#story"],
              ["Work", "#work"],
              ["GoalQuest", "#goalquest"],
              ["Certs", "#certifications"],
            ].map(([label, href]) => (
              <a
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:border-teal-200 hover:bg-teal-300/10 hover:text-teal-100"
                href={href}
                key={href}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-zinc-300">
              Mechanical engineering insight meets software reasoning.
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl">
              Bridging the Gap: From Mechanical Engineering to Software Logic.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
              A portfolio for a builder who started with machines in hand,
              moved through printer and photocopier repair, and now studies
              computer science while running real technical operations in a
              cyber cafe environment.
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/30 backdrop-blur">
            <div className="grid grid-cols-2 gap-3">
              {["Diagnostics", "Repair", "Networks", "Support"].map((item) => (
                <div
                  className="rounded-md border border-white/10 bg-black/30 p-4"
                  key={item}
                >
                  <p className="text-2xl font-black text-white">{item}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Field-tested discipline for technical problem solving.
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-md border border-amber-300/20 bg-amber-300/10 p-4">
              <p className="font-mono text-sm text-amber-100">
                logic = observe(machine) + debug(system) + ship(solution)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative z-10 border-y border-white/10 bg-black/25 px-6 py-20 sm:px-10 lg:px-12"
        id="story"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Hardware to Code</SectionLabel>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <h2 className="text-4xl font-black tracking-normal text-white sm:text-5xl">
              Repairing machines became a doorway into the software controlling
              them.
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { title: "Tools", icon: <WrenchIcon /> },
                { title: "Printers", icon: <PrinterIcon /> },
                { title: "Code", icon: <CodeIcon /> },
              ].map((step) => (
                <div
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-5"
                  key={step.title}
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-md border border-teal-300/30 bg-teal-300/10 text-teal-200">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400">
                    The same patience used in hardware repair now powers the
                    search for clean software logic.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative z-10 mx-auto grid max-w-7xl gap-6 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-12"
        id="work"
      >
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-7">
          <SectionLabel>Work</SectionLabel>
          <h2 className="text-3xl font-black text-white">Cyber cafe operator</h2>
          <p className="mt-4 leading-8 text-zinc-300">
            Hands-on technical operations across customer systems, print
            workflows, troubleshooting, connectivity, and everyday digital
            services. The role keeps support skills sharp while turning theory
            into practical delivery.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-7">
          <SectionLabel>Study</SectionLabel>
          <h2 className="text-3xl font-black text-white">Computer Science at ABUDLC</h2>
          <p className="mt-4 leading-8 text-zinc-300">
            Academic progress at Ahmadu Bello University Distance Learning
            Centre builds the software foundation behind the transition:
            algorithms, systems thinking, data, and application development.
          </p>
        </div>
      </section>

      <section
        className="relative z-10 border-y border-white/10 bg-zinc-950 px-6 py-20 sm:px-10 lg:px-12"
        id="goalquest"
      >
        <div className="mx-auto max-w-7xl">
          <SectionLabel>Project Showcase</SectionLabel>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <h2 className="text-4xl font-black text-white sm:text-5xl">
                GoalQuest
              </h2>
              <p className="mt-5 text-lg leading-8 text-zinc-300">
                A structured competitive league platform for eFootball players,
                designed around progression, organized divisions, and a deployed
                experience players can actually use.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {["10 divisions", "eFootball league", "Deployed platform"].map(
                  (tag) => (
                    <span
                      className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-100"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-black/40 p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {divisions.map((division) => (
                  <div
                    className="rounded-md border border-white/10 bg-white/[0.05] p-4 text-center"
                    key={division}
                  >
                    <p className="text-sm text-zinc-500">Division</p>
                    <p className="mt-1 text-3xl font-black text-teal-200">
                      {division}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-5 rounded-md border border-teal-300/20 bg-teal-300/10 p-4 text-sm leading-6 text-teal-50">
                Built to make competition visible: tiers, movement, and a clear
                ladder for players moving from casual matches into organized
                league play.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12"
        id="certifications"
      >
        <SectionLabel>Certifications</SectionLabel>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <div
              className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition hover:border-teal-300/40 hover:bg-white/[0.07]"
              key={certification}
            >
              <p className="text-lg font-bold text-white">{certification}</p>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Evidence of the transition from mechanical systems to digital
                systems and software practice.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
