export default function Home() {
  const skills = [
    {
      number: "01",
      title: "Identity Review Skill",
      description:
        "Organizes supplied identity-review signals into a structured confidence assessment for the prototype workflow.",
    },
    {
      number: "02",
      title: "Fraud Signal Skill",
      description:
        "Surfaces potential risk indicators so reviewers can inspect signals before relying on a recommendation.",
    },
    {
      number: "03",
      title: "Trust Score Skill",
      description:
        "Combines available signals into a transparent trust-score output for demo and review purposes.",
    },
    {
      number: "04",
      title: "Agent Decision Skill",
      description:
        "Produces a clear recommendation such as approve, review required, or decline for human follow-up.",
    },
    {
      number: "05",
      title: "Pharos Proof Skill",
      description:
        "Prepares verifiable result metadata for a future tamper-evident proof record on Pharos testnet.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_5%,_rgba(168,85,247,0.2),_transparent_33%),radial-gradient(circle_at_85%_15%,_rgba(34,211,238,0.16),_transparent_30%)]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-300 to-cyan-300 text-lg font-black text-slate-950">
              A
            </span>
            <span>
              Asasanta Nexus <span className="text-fuchsia-200">AI Trust Agent</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#skills" className="transition hover:text-white">AI Skills</a>
            <a href="#architecture" className="transition hover:text-white">Architecture</a>
            <a href="#pharos" className="transition hover:text-white">Pharos</a>
            <a
              href="/trust-agent"
              className="rounded-xl bg-white px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-100"
            >
              Open Demo
            </a>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:pt-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-200/20 bg-fuchsia-200/10 px-4 py-2 text-sm text-fuchsia-100">
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
            Pharos-powered testnet prototype
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Transparent trust decisions for decentralized digital ecosystems.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
            Asasanta Nexus AI Trust Agent is a modular trust-assessment prototype that combines reusable AI skills, reviewer-facing recommendations, and Pharos-ready proof records.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="/trust-agent"
              className="rounded-2xl bg-gradient-to-r from-fuchsia-300 to-cyan-300 px-6 py-4 text-center font-bold text-slate-950 transition hover:-translate-y-0.5"
            >
              Launch AI Trust Demo
            </a>
            <a
              href="#architecture"
              className="rounded-2xl border border-white/15 px-6 py-4 text-center font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
            >
              Explore the workflow
            </a>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-400">
            This is a hackathon prototype for structured review and testnet experimentation. It is not an official identity provider, credit-scoring system, or automated legal/compliance authority.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-fuchsia-400/10 blur-3xl" />
          <div className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-fuchsia-950/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-400">Agent assessment preview</p>
                <h2 className="mt-1 text-xl font-bold">Trust evidence pipeline</h2>
              </div>
              <span className="rounded-full bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">TESTNET MVP</span>
            </div>

            <div className="mt-6 rounded-2xl border border-fuchsia-200/15 bg-fuchsia-200/[0.05] p-5">
              <p className="text-sm text-slate-400">Agent recommendation</p>
              <div className="mt-3 flex items-end justify-between gap-6">
                <div>
                  <p className="text-4xl font-black text-fuchsia-100">REVIEW</p>
                  <p className="mt-1 text-sm text-slate-300">Human decision support, not an autonomous final decision.</p>
                </div>
                <span className="rounded-xl border border-amber-200/20 bg-amber-200/10 px-3 py-2 text-sm font-bold text-amber-100">MEDIUM RISK</span>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                ["Identity Review", "Structured evidence signal"],
                ["Fraud Signal Analysis", "Potential risk indicator"],
                ["Trust Score", "Explainable assessment output"],
                ["Pharos Proof", "Testnet-ready record metadata"],
              ].map(([title, status], index) => (
                <div key={title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 text-sm font-bold text-cyan-200">{index + 1}</span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-0.5 text-sm text-slate-400">{status}</p>
                  </div>
                  <span className="ml-auto h-2.5 w-2.5 rounded-full bg-cyan-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-y border-white/10 bg-black/15 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Modular AI skills</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">A composable trust workflow instead of a black box.</h2>
            <p className="mt-5 leading-7 text-slate-300">Each skill has a clear role in the prototype, making the workflow easier to inspect, extend, and connect to future decentralized applications.</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {skills.map((skill) => (
              <article key={skill.number} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
                <span className="text-sm font-bold text-cyan-300">{skill.number}</span>
                <h3 className="mt-8 text-xl font-bold">{skill.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-300">{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="architecture" className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-7 sm:p-10">
          <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-200">Architecture</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">Signals in. Explainable recommendation out.</h2>
              <p className="mt-5 leading-7 text-slate-300">
                The prototype turns available trust signals into a structured review flow, making room for human oversight before creating a future on-chain proof record.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 sm:p-7">
              <div className="space-y-3 text-sm">
                {[
                  "User and wallet interaction signals",
                  "Identity review and fraud-signal skills",
                  "Trust score and agent recommendation",
                  "Human reviewer confirmation",
                  "Pharos testnet proof metadata",
                  "Future public verification and QR credential layer",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.025] p-4">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-fuchsia-200/10 font-bold text-fuchsia-100">{index + 1}</span>
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pharos" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl border border-cyan-200/15 bg-cyan-200/[0.04] p-7 sm:p-10">
          <div className="grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Pharos integration</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">A testnet-ready evidence layer for future trust portability.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">
                The Pharos proof skill is designed to prepare assessment-result metadata for verifiable on-chain records. The broader goal is portable reputation and transparent verification across decentralized applications.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Proof metadata", "Prepare a record reference for future on-chain verification."],
                ["Wallet workflow", "Connect a compatible wallet for testnet interactions."],
                ["QR verification", "Support future certificate and public-verification experiences."],
                ["Portable reputation", "Enable future interoperability between decentralized services."],
              ].map(([title, description]) => (
                <article key={title} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-black/15 px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-slate-900/70 p-10 text-center sm:p-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-fuchsia-200">Asasanta Nexus AI Trust Agent</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Explore the Pharos trust-assessment prototype.</h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">Review the dashboard workflow, agent skills, and future proof-record direction built for decentralized trust experiments.</p>
          <a href="/trust-agent" className="mt-9 inline-flex rounded-2xl bg-white px-6 py-4 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100">Open the demo</a>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Asasanta Nexus AI Trust Agent · Pharos testnet prototype</p>
          <a className="transition hover:text-white" href="https://github.com/ASASANTA360/asasanta-nexus-app" target="_blank" rel="noreferrer">GitHub repository</a>
        </div>
      </footer>
    </main>
  );
}
