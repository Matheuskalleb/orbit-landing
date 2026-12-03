
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Card, Eyebrow, FadeIn, worlds } from "@/components/orbit";
import { audiences, demoWorlds, graphPairs, networkLinks, networkStats } from "./landingData";

export function OrbitHero() {
  const rings = [140, 200, 260];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-full shadow-glow opacity-40" />
      {rings.map((radius) => (
        <div
          key={radius}
          className="absolute left-1/2 top-1/2 rounded-full border border-border"
          style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }}
        />
      ))}
      {worlds.map((world, index) => {
        const radius = rings[index % rings.length]!;
        const duration = 30 + index * 9;
        return (
          <motion.div
            key={world.slug}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            initial={{ rotate: index * 72 }}
            animate={{ rotate: index * 72 + 360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="absolute"
              style={{ left: radius - 26, top: -26 }}
              initial={{ rotate: -index * 72 }}
              animate={{ rotate: -index * 72 - 360 }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
            >
              <div className="glass grid h-[52px] w-[52px] place-items-center rounded-full text-xl" style={{ boxShadow: `0 0 30px -6px ${world.color}` }}>
                {world.emoji}
              </div>
              <p className="mt-1 text-center font-mono text-[10px] text-muted-foreground">{world.name}</p>
            </motion.div>
          </motion.div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand p-[2px] shadow-glow">
        <div className="grid h-full w-full place-items-center rounded-full bg-background text-center">
          <div>
            <p className="font-display text-xl italic leading-none">Your</p>
            <p className="font-mono text-[10px] text-muted-foreground">UNIVERSE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MiniGraph() {
  return (
    <div className="grid gap-4">
      {graphPairs.map(([source, target, value], index) => (
        <FadeIn key={`${source}-${target}`} delay={index * 0.12}>
          <div className="glass flex items-center gap-2 rounded-2xl p-4 md:gap-4 md:p-6">
            <span className="min-w-0 flex-1 rounded-xl bg-secondary px-2 py-2 text-center text-xs md:rounded-full md:px-4 md:text-sm">{source}</span>
            <div className="relative h-px w-8 shrink-0 bg-border md:w-auto md:flex-1">
              <motion.span className="absolute -top-1 h-2 w-2 rounded-full bg-primary shadow-glow" animate={{ left: ["0%", "100%", "0%"] }} transition={{ duration: 3 + index, repeat: Infinity, ease: "easeInOut" }} />
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-primary md:text-xs">←→ {value} shared</span>
            </div>
            <span className="min-w-0 flex-1 rounded-xl bg-secondary px-2 py-2 text-center text-xs md:rounded-full md:px-4 md:text-sm">{target}</span>
          </div>
        </FadeIn>
      ))}
    </div>
  );
}

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl border-t border-border px-6 py-28">
      <FadeIn>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-5xl leading-tight md:text-6xl">{title}</h2>
      </FadeIn>
      <div className="mt-14">{children}</div>
    </section>
  );
}

export function NetworkMockup() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-glow">
      <div className="flex items-center gap-1.5 px-3 pb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary-glow" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">orbit.app/your-network</span>
      </div>
      <div className="grid gap-3 lg:grid-cols-[1.45fr_0.75fr]">
        <div className="rounded-2xl border border-border bg-background p-5 md:p-7">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">One Network</p>
              <h3 className="mt-2 font-display text-4xl">Your Network</h3>
              <p className="mt-2 text-sm text-muted-foreground">Every World. One audience.</p>
            </div>
            <span className="glass w-fit rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-glow">Ecosystem live</span>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-3 border-y border-border py-5">
            {networkStats.map(([value, label]) => (
              <div key={label}><p className="text-xl font-medium md:text-2xl">{value}</p><p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p></div>
            ))}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {demoWorlds.map(([emoji, name, members]) => (
              <div key={name} className="rounded-xl border border-border bg-card/60 p-4">
                <span className="text-2xl">{emoji}</span>
                <p className="mt-4 font-medium">{name}</p>
                <p className="mt-1 font-mono text-[10px] text-muted-foreground">{members}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          <div className="rounded-2xl border border-border bg-background p-5 md:p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">One Community</p>
            <h3 className="mt-2 text-xl font-medium">Everyone belongs here.</h3>
            <div className="mt-5 space-y-2 text-sm">
              {["# announcements", "# gaming-general", "# podcast-ideas", "# ai-lab"].map((channel, index) => (
                <p key={channel} className={`rounded-lg px-3 py-2 ${index === 1 ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>{channel}</p>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-5 md:p-6">
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">One Ecosystem</p>
              <p className="mt-3 text-lg leading-snug">Content, conversations and audience insight stay connected.</p>
              <p className="mt-4 text-sm text-muted-foreground">No fragmented audience. No starting from zero.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {networkLinks.map(([to, title, description], index) => (
          <a key={to} href={to} className="group rounded-2xl border border-border bg-background p-5 transition hover:-translate-y-1 hover:border-primary/50">
            <p className="font-mono text-xs text-primary">0{index + 1}</p>
            <p className="mt-4 font-medium">{title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            <p className="mt-4 text-sm text-primary opacity-0 transition group-hover:opacity-100">Open demo →</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function AudienceBand() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-card/40">
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20">
        <FadeIn>
          <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 font-display text-4xl leading-tight md:text-6xl">
            <span>One audience.</span><span>One ecosystem.</span><span className="italic text-gradient">Infinite content spaces.</span>
          </div>
        </FadeIn>
        <div className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-border pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Built For</p>
          <p className="font-display text-2xl italic md:text-3xl">Creators with more than one audience.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {audiences.map(([emoji, name], index) => (
            <FadeIn key={name} delay={index * 0.06}>
              <span className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm"><span className="text-lg">{emoji}</span>{name}</span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
