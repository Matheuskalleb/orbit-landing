
import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { Card, Eyebrow, FadeIn, TopNav, worlds } from "@/components/orbit";
import { AudienceBand, MiniGraph, NetworkMockup, OrbitHero, Section } from "@/components/landing/LandingSections";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <MotionConfig reducedMotion="user">
    <div className="overflow-hidden">
      <TopNav />
      <section className="relative">
        <div className="grid-bg absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-20 lg:grid-cols-2">
          <FadeIn>
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary-glow" />Now onboarding founding creators</span>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] md:text-8xl">Build Your <span className="text-gradient italic">Universe</span></h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Creators gained the freedom to publish. Now it's time to gain the freedom to organize.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#access" className="rounded-full bg-foreground px-6 py-3 text-center text-sm font-medium text-background">Join the Founding Creators</a>
              <a href="#demo" className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition hover:border-primary/50"><span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-[9px] text-primary-foreground">▶</span>See Orbit In Action</a>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}><OrbitHero /></FadeIn>
        </div>
      </section>

      <AudienceBand />

      <Section id="shift" eyebrow="The shift" title="The Internet Changed. Creator Infrastructure Didn't.">
        <div className="grid gap-4 md:grid-cols-2">
          <Card><p className="font-mono text-xs text-muted-foreground">THEN</p><p className="mt-3 text-2xl">Creators became media companies.</p></Card>
          <Card><p className="font-mono text-xs text-muted-foreground">STILL</p><p className="mt-3 text-2xl">Platforms still treat them as channels.</p></Card>
        </div>
        <p className="mt-10 text-center font-display text-4xl italic text-gradient md:text-5xl">Orbit is built for what creators became.</p>
      </Section>

      <Section id="before-after" eyebrow="01 — Before / After" title="One audience. Two very different ways to organize it.">
        <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Card className="border-destructive/30">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-destructive">Today</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {["YouTube Channel", "Discord Server", "Podcast", "Patreon", "Newsletter"].map((tool) => (
                <div key={tool} className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3"><span className="h-2 w-2 rounded-full bg-muted-foreground" /><span>{tool}</span></div>
              ))}
            </div>
            <p className="mt-6 font-display text-3xl">Multiple tools.<br /><span className="italic text-muted-foreground">One audience.</span></p>
          </Card>
          <div className="grid place-items-center" aria-hidden="true">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary lg:hidden">↓</span>
            <span className="hidden h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary lg:grid">→</span>
          </div>
          <Card className="border-primary/40 bg-primary/5 shadow-glow">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Orbit</p>
            <div className="mt-6 grid gap-3">
              {["One Network", "Multiple Worlds", "One Community", "One Ecosystem"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-primary/20 bg-background px-4 py-3"><span className="h-2 w-2 rounded-full bg-primary shadow-glow" /><span>{item}</span></div>
              ))}
            </div>
            <p className="mt-6 font-display text-3xl">One ecosystem.<br /><span className="italic text-gradient">Built around you.</span></p>
          </Card>
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-lg text-muted-foreground">Orbit helps creators organize their ecosystem without fragmenting their audience.</p>
      </Section>

      <Section id="demo" eyebrow="See Orbit In Action" title="One Network. Your entire ecosystem.">
        <p className="-mt-8 mb-10 max-w-2xl text-lg text-muted-foreground">Explore a living Network where every World, conversation and audience insight lives together.</p>
        <NetworkMockup />
      </Section>



      <Section id="solution" eyebrow="02 — The solution" title="One Network. Every World you create.">
        <div className="mb-10 flex flex-wrap gap-x-10 gap-y-2 font-display text-3xl md:text-4xl"><span>One identity.</span><span>One ecosystem.</span><span className="italic text-gradient">Infinite possibilities.</span></div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card><p className="font-mono text-xs text-primary">NETWORK · YOUR BRAND</p><p className="mt-3 text-2xl">Your brand identity.</p><p className="mt-2 text-muted-foreground">A single home fans follow — not another channel to grow from zero.</p></Card>
          <Card><p className="font-mono text-xs text-primary-glow">WORLDS · CONTENT SPACES</p><p className="mt-3 text-2xl">Dedicated spaces for each topic you create.</p><p className="mt-2 text-muted-foreground">Fans follow the Network, then choose which Worlds they want to live in.</p></Card>
        </div>
      </Section>

      <Section id="worlds" eyebrow="03 — Worlds (Content Spaces)" title="Gaming on Monday. Podcast on Friday. Same audience.">
        <div className="-mt-8 mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg text-muted-foreground">Worlds are independent spaces inside your ecosystem. Create only the ones that make sense for you.</p>
          <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
            {["Gaming", "Podcast", "Community", "Education", "Members"].map((example) => <span key={example} className="rounded-full border border-border bg-card/60 px-3 py-1.5">{example}</span>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {worlds.map((w, i) => (
            <FadeIn key={w.slug} delay={i * 0.07}>
              <a href="/world" className="group block rounded-xl border border-border bg-card/60 p-5 transition hover:-translate-y-1 hover:border-primary/40">
                <div className="text-3xl">{w.emoji}</div><p className="mt-6 font-medium">{w.name}</p><p className="font-mono text-xs text-muted-foreground">{w.members} members</p>
              </a>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="community" eyebrow="04 — Community" title="Conversations that live where the content lives.">
        <Card className="grid gap-0 p-0 md:grid-cols-[220px_1fr]">
          <div className="border-b border-border p-4 font-mono text-sm text-muted-foreground md:border-b-0 md:border-r">
            {["# announcements", "# gaming-general", "# clips", "# podcast-ideas", "# ai-lab"].map((c, i) => <p key={c} className={`rounded px-2 py-1.5 ${i === 1 ? "bg-secondary text-foreground" : ""}`}>{c}</p>)}
          </div>
          <div className="space-y-4 p-6 text-sm">
            {[["Host", "Ranked grind tonight at 9pm — who's in?"], ["nova_k", "In. Bringing the clips from last week 🔥"], ["drift", "Can we get a Cars x Gaming crossover stream?"]].map(([u, m]) => (
              <div key={m} className="flex gap-3"><div className="h-8 w-8 shrink-0 rounded-full bg-brand" /><div><p className="font-medium">{u}</p><p className="text-muted-foreground">{m}</p></div></div>
            ))}
          </div>
        </Card>
      </Section>

      <Section id="analytics" eyebrow="05 — Creator Graph™" title="Understand where your audience goes next.">
        <p className="-mt-8 mb-4 font-display text-3xl italic text-muted-foreground">Not just what they watch.</p>
        <p className="mb-10 max-w-2xl text-muted-foreground">Every World you open makes the map sharper. What you end up with is the one asset no platform can hand you: a live picture of how your own audience moves.</p>
        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-4 shadow-glow md:p-8"><MiniGraph /></div>
          <div className="grid gap-3">
            {[["Compounds", "Every new World sharpens the map. The graph is worth more every month you stay."], ["Only yours", "No platform sees across your Gaming, Podcast and AI Worlds at once. You do."], ["Can't be bought", "Followers are rented. A live map of how your audience actually moves is not."]].map(([title, body], i) => (
              <FadeIn key={title} delay={i * 0.1} className="h-full">
                <Card className="h-full border-primary/20">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
        <p className="mt-10 font-display text-3xl italic text-gradient md:text-4xl">Attention is rented. The graph is yours.</p>
        <a href="/analytics" className="mt-6 inline-block text-sm text-primary">Explore the Creator Graph™ →</a>
      </Section>

      <section className="relative overflow-hidden border-t border-border px-6 py-40 text-center">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-10 blur-3xl" />
        <FadeIn className="relative mx-auto max-w-5xl">
          <p className="font-display text-5xl leading-tight text-muted-foreground md:text-7xl">Stop Building Around Platforms.</p>
          <p className="mt-4 font-display text-5xl italic leading-tight text-gradient md:text-7xl">Start Building Around Your Audience.</p>
          <p className="mx-auto mt-10 max-w-xl text-lg text-muted-foreground">Algorithms change. Platforms rise and fall. The people who chose you stay. Orbit gives them a home that belongs to you.</p>
        </FadeIn>
      </section>

      <section id="access" className="mx-auto max-w-6xl px-6 pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-12 text-center shadow-glow md:p-20">
          <div className="grid-bg absolute inset-0" />
          <div className="relative">
            <Eyebrow>06 — Founding Creators</Eyebrow>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Your universe is waiting.</h2>
            {done ? <p className="mt-8 text-primary-glow">You're on the list. We'll be in touch.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-lg flex-col gap-2 sm:flex-row">
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="you@creator.com" className="flex-1 rounded-full border border-input bg-background px-5 py-3 text-sm outline-none focus:border-primary" />
                <button type="submit" className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground">Join the Founding Creators</button>
              </form>
            )}
          </div>
        </div>
      </section>
      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 ORBIT Labs</footer>
    </div>
    </MotionConfig>
  );
}
