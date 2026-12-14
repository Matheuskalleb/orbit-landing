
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
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-primary md:text-xs">←→ {value} conexão</span>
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
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Uma Network</p>
              <h3 className="mt-2 font-display text-4xl">Sua Network</h3>
              <p className="mt-2 text-sm text-muted-foreground">Cada World. Uma audiência.</p>
            </div>
            <span className="glass w-fit rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-primary-glow">Ecossistema ativo</span>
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
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary-glow">Uma comunidade</p>
            <h3 className="mt-2 text-xl font-medium">Todos pertencem aqui.</h3>
            <div className="mt-5 space-y-2 text-sm">
              {["# avisos", "# gaming-geral", "# ideias-podcast", "# lab-ia"].map((channel, index) => (
                <p key={channel} className={`rounded-lg px-3 py-2 ${index === 1 ? "bg-secondary text-foreground" : "text-muted-foreground"}`}>{channel}</p>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-5 md:p-6">
            <div className="grid-bg absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Um ecossistema</p>
                <p className="mt-3 text-lg leading-snug">Conteúdo, conversas e insights permanecem conectados.</p>
                <p className="mt-4 text-sm text-muted-foreground">Sem audiência fragmentada. Sem começar do zero.</p>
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
            <p className="mt-4 text-sm text-primary opacity-0 transition group-hover:opacity-100">Abrir demo →</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export function ComparisonSection() {
  const fragmented = ["YouTube", "Discord", "Podcast", "Newsletter", "Assinaturas"];
  const orbitWorlds = ["Uma Network", "Muitos espaços de conteúdo", "Uma comunidade"];

  return (
    <Section id="before-after" eyebrow="01 — Comparação" title="Hoje vs Orbit">
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <Card className="border-destructive/30">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-destructive">Hoje</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
            {fragmented.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-muted-foreground" /><span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 font-display text-3xl">Audiência<br /><span className="italic text-muted-foreground">fragmentada</span></p>
        </Card>

        <div className="grid place-items-center" aria-hidden="true">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary lg:hidden">↓</span>
          <span className="hidden h-11 w-11 place-items-center rounded-full border border-border bg-card text-primary lg:grid">→</span>
        </div>

        <Card className="border-primary/40 bg-primary/5 shadow-glow">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Orbit Network</p>
          <div className="mt-6 grid gap-3">
            {orbitWorlds.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-primary/20 bg-background px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-primary shadow-glow" /><span>{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 font-display text-3xl">Uma audiência.<br /><span className="italic text-gradient">Um ecossistema.</span></p>
        </Card>
      </div>
    </Section>
  );
}

export function EcosystemSection() {
  const worldsExamples = ["Gaming", "Ao vivo", "Podcast", "Cursos", "Comunidade", "Eventos"];

  return (
    <Section id="ecosystem" eyebrow="02 — Orbit Network" title="Seu Ecossistema. Suas Regras.">
      <p className="-mt-8 mb-10 max-w-2xl text-lg text-muted-foreground">Você define a estrutura.<br />Orbit fornece a infraestrutura.</p>
      <Card className="grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Worlds</p>
          <h3 className="mt-3 max-w-md font-display text-3xl">Espaços independentes de conteúdo dentro do seu ecossistema.</h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Cada World representa um tema, formato ou experiência dentro da sua Network.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {worldsExamples.map((item) => (
            <div key={item} className="rounded-xl border border-border bg-background px-4 py-5 text-center text-sm">{item}</div>
          ))}
        </div>
      </Card>
    </Section>
  );
}

export function DemoFlow() {
  const steps = ["Criador", "Network", "Worlds", "Comunidade"];

  return (
    <div className="grid items-stretch gap-3 sm:grid-cols-7">
      {steps.map((step, index) => (
        <div key={step} className="contents">
          <div className="rounded-2xl border border-border bg-card px-4 py-5 text-center sm:col-span-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">0{index + 1}</p>
            <p className="mt-3 font-display text-xl">{step}</p>
          </div>
          {index < steps.length - 1 && (
            <div className="grid place-items-center text-primary" aria-hidden="true">
              <span className="sm:hidden">↓</span><span className="hidden sm:block">→</span>
            </div>
          )}
        </div>
      ))}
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
            <span>Uma audiência.</span><span>Um ecossistema.</span><span className="italic text-gradient">Espaços infinitos.</span>
          </div>
        </FadeIn>
        <div className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-border pt-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Feito para</p>
          <p className="font-display text-2xl italic md:text-3xl">Criadores com mais de uma audiência.</p>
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
