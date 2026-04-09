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
            <a href="#expertise" className="text-sm text-neutral-300 transition hover:text-white">
              Expertise
            </a>
            <a href="#credentials" className="text-sm text-neutral-300 transition hover:text-white">
              Credentials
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
              Customer Success • Cloud • AI
            </p>

            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Customer Success leader driving adoption, retention, and growth across
              cloud and SaaS accounts
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-300 sm:text-xl">
              I help Mid-Market and Enterprise customers realize business value from
              complex technology platforms through strategic account management,
              executive engagement, technical guidance, and proactive risk mitigation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
              >
                Get in touch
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

      <section id="about" className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              I build strong customer relationships that translate technical value into
              business outcomes
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300">
              My background spans technical customer success, enterprise support, and
              cloud adoption. I work closely with customer stakeholders to create clear
              success plans, improve product adoption, reduce risk, and uncover growth
              opportunities across complex accounts.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-300">
              I bring a blend of commercial awareness and technical fluency, allowing me
              to partner effectively with executives, product teams, engineers, and end
              users while keeping the focus on measurable customer outcomes.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Snapshot
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-neutral-300">
              <li>Technical Customer Success Manager supporting cloud and AI accounts</li>
              <li>Experience owning strategic customer relationships and account health</li>
              <li>Strong background in QBRs, adoption strategy, and executive communication</li>
              <li>Enterprise SaaS support experience across large-scale environments and integrations</li>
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
              Customer-facing experience across cloud, AI, and enterprise SaaS
            </h2>
          </div>

          <div className="mt-12 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Technical Customer Success Manager, Senior Analyst
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    Accenture on Microsoft Account • December 2022 – Present
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-300">
                Manage a book of business of cloud and AI customers, partnering with
                stakeholders to drive platform adoption, long-term account growth, and
                measurable business value.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>
                  Build and execute success plans aligned to customer business objectives
                </li>
                <li>
                  Consistently drive 150–200% attainment of cloud consumption targets
                </li>
                <li>
                  Lead QBRs and executive reviews that connect usage, ROI, and adoption
                  to customer priorities
                </li>
                <li>
                  Serve as a trusted advisor on cloud architecture and AI workloads from
                  deployment through production scale
                </li>
                <li>
                  Partner with Sales, Engineering, and Product to remove blockers and
                  identify expansion opportunities
                </li>
                <li>
                  Own account health and risk management, proactively addressing churn signals
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Senior Technical Application Support Engineer
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    OneTrust • November 2022 – December 2022
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-300">
                Supported enterprise customers on a leading SaaS platform, helping resolve
                complex technical issues and improve customer experience across large-scale
                environments.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Technical Application Support Engineer
                  </h3>
                  <p className="mt-2 text-sm text-neutral-400">
                    OneTrust • November 2020 – November 2022
                  </p>
                </div>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-300">
                Worked directly with enterprise customers on platform configuration,
                integrations, escalations, documentation, and enablement. Partnered with
                Product and Engineering to resolve critical issues, improve workflows, and
                strengthen long-term platform adoption.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Expertise
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Core strengths for Mid-Market and Enterprise Customer Success
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Account Management</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Book of business ownership, success planning, adoption strategy, renewal
                support, risk management, and expansion identification.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Executive Engagement</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                QBR leadership, strategic reviews, stakeholder alignment, and value
                storytelling grounded in usage, ROI, and business objectives.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Technical Fluency</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Cloud architecture guidance, AI workloads, API integrations, SaaS
                platforms, analytics, and cross-functional collaboration with technical teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="credentials" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Credentials
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Certifications and technical foundation
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Microsoft Certifications</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>Azure AI Engineer Associate (AI-102)</li>
                <li>Azure Administrator Associate (AZ-104)</li>
                <li>Azure Fundamentals (AZ-900)</li>
                <li>Azure AI Fundamentals (AI-900)</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Additional Expertise</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>IAPP Certified Information Privacy Professional (CIPP/E)</li>
                <li>IAPP Certified Information Privacy Manager (CIPM)</li>
                <li>Azure OpenAI Service, SaaS Platforms, API Integrations</li>
                <li>Power BI, Salesforce, Dynamics 365, Customer Usage Analytics</li>
              </ul>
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
              I’m especially interested in Customer Success opportunities focused on
              Mid-Market and Enterprise customers across SaaS, cloud, and AI platforms.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:mn@matt-nall.com"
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