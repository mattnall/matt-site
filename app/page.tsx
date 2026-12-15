import Image from "next/image";
import headshot from "../public/headshot.jpg";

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
            <Image
              src={headshot}
              alt="Matt Nall"
              width={128}
              height={128}
              preload
              className="mb-10 h-24 w-24 rounded-full object-cover ring-1 ring-white/20 sm:h-32 sm:w-32"
            />

            <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-neutral-400">
              SaaS Implementation • Privacy • Cloud & AI
            </p>

            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              I turn complex SaaS platforms into working customer solutions, from
              kick-off to <span className="whitespace-nowrap">go-live</span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-300 sm:text-xl">
              Privacy-certified technical consultant (CIPP/E, CIPM) with two years
              hands-on with the OneTrust platform and deep Azure cloud and AI
              experience. I gather requirements, configure and integrate, resolve
              escalations, and keep customers adopting long after launch.
            </p>

            <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-500">OneTrust platform</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">2 years</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-500">IAPP certified</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">CIPP/E · CIPM</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-500">Azure certifications</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">4</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.15em] text-neutral-500">Cloud consumption targets</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">150–200%</dd>
              </div>
            </dl>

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
              I bridge the gap between what customers need and what the platform
              delivers
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-300">
              My background spans OneTrust platform support, technical customer
              success, and cloud and AI adoption. I work with customer stakeholders
              from discovery through deployment: translating business and regulatory
              requirements into configuration, owning technical escalations, and
              keeping timelines, scope, and risks visible.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-neutral-300">
              My privacy certifications mean I can advise on program best practice,
              not just the tooling. I explain complex technical concepts clearly to
              any audience and act as the customer’s advocate with Product and
              Engineering.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
              Snapshot
            </p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-neutral-300">
              <li>Two years hands-on with the OneTrust platform: configuration, integrations, and escalations</li>
              <li>IAPP Certified Information Privacy Professional (CIPP/E) and Manager (CIPM)</li>
              <li>Azure AI Engineer and Administrator certified, with API and cloud architecture fluency</li>
              <li>Customer advocate who partners with Sales, Product, and Engineering</li>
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
              Technical, customer-facing experience across SaaS, privacy, and cloud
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
                Technical advisor to a book of cloud and AI customers, guiding them from
                deployment through production scale and partnering with engineering and
                product teams to deliver measurable business value.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>
                  Advise customers on cloud architecture and AI workloads from deployment
                  through production scale
                </li>
                <li>
                  Build and execute success plans that turn business objectives into
                  technical milestones
                </li>
                <li>
                  Monitor usage and adoption, and present findings in QBRs and executive
                  reviews tied to ROI and customer priorities
                </li>
                <li>
                  Proactively identify and communicate risks to timelines, adoption, and
                  account health
                </li>
                <li>
                  Partner with Sales, Engineering, and Product to remove technical blockers
                </li>
                <li>
                  Consistently drive 150–200% attainment of cloud consumption targets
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
                Senior technical point of contact for enterprise customers on the OneTrust
                platform, resolving complex technical issues and improving customer
                experience across large-scale environments.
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
                Worked directly with enterprise customers across the OneTrust platform,
                from configuration questions to critical escalations.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>Supported platform configuration and integrations for enterprise customers</li>
                <li>Triaged, prioritized, and drove resolution of escalated technical issues</li>
                <li>
                  Partnered with Product and Engineering to resolve critical issues and
                  improve workflows
                </li>
                <li>Wrote documentation and delivered enablement to strengthen long-term adoption</li>
              </ul>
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
              What I bring to a technical implementation
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Implementation Delivery</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Requirements gathering, platform configuration, documentation, and managing timelines, scope, and risks from kick-off through go-live.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Technical Troubleshooting</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Escalation triage, API integrations, SaaS architecture, and root-cause work alongside engineering teams.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Privacy & Regulatory</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                CIPP/E and CIPM certified. I advise on privacy program best practice, not just platform settings.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Cloud & AI</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Azure architecture, Azure OpenAI Service, and AI workloads from deployment through production scale.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Consultative Communication</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Discovery sessions, project presentations, and QBRs, with technical concepts explained for any audience.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Customer Advocacy</h3>
              <p className="mt-4 text-sm leading-7 text-neutral-300">
                Representing customer needs to Product and Engineering, and partnering across Sales, Support, and Customer Success.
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
              Privacy, cloud, and platform credentials
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Privacy (IAPP)</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>Certified Information Privacy Professional/Europe (CIPP/E)</li>
                <li>Certified Information Privacy Manager (CIPM)</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Microsoft Azure</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>Azure AI Engineer Associate (AI-102)</li>
                <li>Azure Administrator Associate (AZ-104)</li>
                <li>Azure Fundamentals (AZ-900)</li>
                <li>Azure AI Fundamentals (AI-900)</li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="text-xl font-semibold text-white">Platforms & Tools</h3>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-neutral-300">
                <li>OneTrust platform</li>
                <li>Azure OpenAI Service, SaaS platforms, API integrations</li>
                <li>Salesforce, Dynamics 365</li>
                <li>Power BI and customer usage analytics</li>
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
              I’m especially interested in technical implementation and consulting
              roles where I help customers deploy and get value from SaaS platforms,
              particularly in privacy, data governance, and AI.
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