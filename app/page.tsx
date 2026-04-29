import { ArrowRight, Bot, CheckCircle2, Workflow, Wrench } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const CAL_LINK = "https://cal.com/asifiqbal"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="inline-flex items-center" aria-label="Adommo home">
            <Image
              src="/adommo-logo.png"
              alt="Adommo"
              width={520}
              height={104}
              priority
              className="h-6 w-auto md:h-7"
            />
          </Link>
          <Link
            href={CAL_LINK}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>Book a call</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
        {/* Glow effect */}
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Boutique Zendesk &amp; CX Engineering
            </div>
            <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl lg:text-7xl">
              Zendesk &amp; CX systems that{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                actually work
              </span>
              .
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
              Helping SMBs fix broken helpdesk setups, reduce ticket volume, and make their support
              teams faster.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href={CAL_LINK}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Book a Free Discovery Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                No pitch decks. No fluff.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="border-y border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-medium">
                Work featured in Zendesk&apos;s own marketing
              </p>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Workflow className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-medium">Previously: Engineering Lead, Upwork</p>
            </div>
          </div>
        </div>
      </section>

      {/* What we fix */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            What we fix
          </span>
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Three problems we solve in production
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <FixCard
            icon={<Wrench className="h-6 w-6" aria-hidden="true" />}
            number="01"
            title="Bloated Zendesk setups"
            body="Redundant automations, broken triggers, API overuse. We clean it up."
          />
          <FixCard
            icon={<Bot className="h-6 w-6" aria-hidden="true" />}
            number="02"
            title="Low chatbot resolution"
            body="Bots that escalate everything. We build ones that actually resolve."
          />
          <FixCard
            icon={<Workflow className="h-6 w-6" aria-hidden="true" />}
            number="03"
            title="Slow support teams"
            body="Agents drowning in repetitive tickets. We fix the workflows."
          />
        </div>
      </section>

      {/* Results */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mb-16 flex flex-col items-center text-center">
            <span className="mb-4 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Results
            </span>
            <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              Numbers from production systems
            </h2>
            <p className="mt-4 text-muted-foreground">Data from production systems.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Stat value="60%" label="reduction in Zendesk API usage" />
            <Stat value="58%" label="lift in chatbot resolution rate" />
            <Stat value="60%" label="boost in CS agent productivity" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
          {/* Background glow */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative px-8 py-16 md:px-16 md:py-24">
            <div className="flex flex-col items-center gap-8 text-center lg:flex-row lg:justify-between lg:text-left">
              <div className="max-w-xl">
                <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                  Got a Zendesk problem?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Let&apos;s look at it together. Free 20-minute call, no obligations.
                </p>
              </div>
              <Link
                href={CAL_LINK}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Book a Free Call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col gap-12 lg:gap-16 lg:flex-row lg:items-start lg:justify-between">
            {/* Logo and copyright */}
            <div className="flex flex-col gap-4 flex-shrink-0">
              <Image
                src="/adommo-logo.png"
                alt="Adommo"
                width={520}
                height={104}
                className="h-6 w-auto"
              />
              <span className="text-sm text-muted-foreground">© 2025 Adommo LLC</span>
            </div>

            {/* Office addresses - centered column */}
            <div className="grid grid-cols-2 gap-8 md:gap-16">
              {/* Bangladesh Office */}
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">Bangladesh Office</h3>
                <address className="flex flex-col gap-1 text-sm not-italic text-muted-foreground">
                  <span>Level# 3, House# 21/A</span>
                  <span>Purana Paltan</span>
                  <span>Dhaka-1000</span>
                  <Link
                    href="tel:+8801953300446"
                    className="mt-2 transition-colors hover:text-primary"
                  >
                    +880 195 330 0446
                  </Link>
                </address>
              </div>

              {/* USA Office */}
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">USA Office</h3>
                <address className="flex flex-col gap-1 text-sm not-italic text-muted-foreground">
                  <span>30 N Gould St, Ste R</span>
                  <span>Sheridan, WY 82801</span>
                  <Link
                    href="tel:+13078862424"
                    className="mt-2 transition-colors hover:text-primary"
                  >
                    +1 (307) 886-2424
                  </Link>
                </address>
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3 flex-shrink-0">
              <h3 className="text-sm font-semibold text-foreground">Contact</h3>
              <Link
                href="mailto:info@adommo.com"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                info@adommo.com
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

function FixCard({
  icon,
  number,
  title,
  body,
}: {
  icon: React.ReactNode
  number: string
  title: string
  body: string
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            {icon}
          </div>
          <span className="text-sm font-medium text-muted-foreground">{number}</span>
        </div>
        <h3 className="mb-3 text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 text-center transition-all hover:border-primary/50">
      <div className="text-5xl font-bold tracking-tight text-primary md:text-6xl">{value}</div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{label}</p>
    </div>
  )
}
