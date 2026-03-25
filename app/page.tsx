export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
          <a href="#top" className="text-sm font-semibold tracking-[0.2em] text-white">
            MATT NALL
          </a>

          <nav className="hidden gap-6 md:flex">
            <a href="#about" className="text-sm text-neutral-300 transition hover:text-white">
              About
            </a>
            <a href="#experience" className="text-sm text-neutral-300 transition hover:text-white">
              Experience
            </a>
            <a href="#focus" className="text-sm text-neutral-300 transition hover:text-white">
              Focus
            </a>
            <a href="#contact" className="text-sm text-neutral-300 transition hover:text-white">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section id="top" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-neutral-400">
              AI • Cloud • Startups
            </p>

            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Helping startups scale with AI, Azure, and strong execution
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-300 sm:text-xl">
              I work with high-growth startups on cloud architecture, AI adoption,
              commercialization, and the practical decisions required to scale.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Get in touch
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              I work at the intersection of startups, AI infrastructure, and growth
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300">
              My work centers on helping ambitious startups make better technical
              and commercial decisions as they build with modern AI and cloud platforms.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-300">
              I care about practical execution: clear architecture, strong customer
              outcomes, efficient scaling, and helping teams move from experimentation
              to real adoption.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Snapshot
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-neutral-300">
              <li>Based in the startup and cloud ecosystem</li>
              <li>Focused on AI adoption, Azure, and go-to-market alignment</li>
              <li>Interested in infrastructure, product strategy, and customer success</li>
              <li>Building a simple home on the web for my work and ideas</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="experience" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Experience
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Work centered on startup execution and cloud adoption
            </h2>
          </div>

          <div className="mt-12 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Startup Advisor / Customer Success
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    Microsoft Azure ecosystem
                  </p>
                </div>
                <p className="text-sm text-neutral-400">Current</p>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-300">
                Supporting startups on AI and cloud adoption, infrastructure strategy,
                Azure benefits, scaling decisions, and practical execution across fast-moving teams.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Technical and commercial advisor
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    Startups, AI, and growth-oriented organizations
                  </p>
                </div>
                <p className="text-sm text-neutral-400">Ongoing focus</p>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-300">
                Bridging technical conversations with business outcomes, especially
                where AI infrastructure, product adoption, and commercialization intersect.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="focus" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Focus
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A few areas I spend the most time on
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">AI adoption</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Helping teams evaluate models, define use cases, and move from
                experimentation to meaningful production value.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Cloud architecture</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Supporting infrastructure decisions around scale, reliability,
                performance, and the realities of growing technical teams.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Startup execution</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Working across technical, product, and go-to-market conversations
                to help startups stay focused and move faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Let’s connect
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-300">
              I’m interested in conversations around startups, AI infrastructure,
              cloud adoption, and thoughtful execution.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mattnall96@gmail.com"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Email me
              </a>

              <a
                href="https://www.linkedin.com/in/matt-nall/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-neutral-500 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <p>© 2026 Matt Nall</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </footer>
    </main>
  );
}