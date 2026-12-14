
import { MotionConfig } from "framer-motion";
import { useState } from "react";
import { Card, Eyebrow, FadeIn, TopNav, worlds } from "@/components/orbit";
import { AudienceBand, ComparisonSection, EcosystemSection, MiniGraph, NetworkMockup, OrbitHero, Section, DemoFlow } from "@/components/landing/LandingSections";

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
            <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary-glow" />Onboarding criadores fundadores</span>
            <h1 className="mt-6 font-display text-6xl leading-[0.95] md:text-8xl">O seu universo criativo <span className="text-gradient italic">começa aqui.</span></h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Organize conteúdo, comunidade e audiência em um único ecossistema.<br />Sem fragmentar sua marca entre múltiplas plataformas.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#access" className="rounded-full bg-foreground px-6 py-3 text-center text-sm font-medium text-background">Comece seu Ecossistema</a>
              <a href="#demo" className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition hover:border-primary/50"><span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-[9px] text-primary-foreground">▶</span>Veja a Orbit em ação</a>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}><OrbitHero /></FadeIn>
        </div>
      </section>

      <AudienceBand />

      <Section id="shift" eyebrow="A mudança" title="Criadores evoluíram. A infraestrutura precisa evoluir com eles.">
        <div className="grid gap-4 md:grid-cols-2">
          <Card><p className="font-mono text-xs text-muted-foreground">ANTES</p><p className="mt-3 text-2xl">YouTube deu aos criadores liberdade para publicar.</p></Card>
          <Card><p className="font-mono text-xs text-muted-foreground">AGORA</p><p className="mt-3 text-2xl">Orbit dá aos criadores liberdade para organizar todo o seu ecossistema.</p></Card>
        </div>
        <p className="mt-10 text-center font-display text-4xl italic text-gradient md:text-5xl">Uma plataforma para o que os criadores se tornaram.</p>
      </Section>

      <ComparisonSection />
      <EcosystemSection />

      <Section id="demo" eyebrow="Veja a Orbit em ação" title="Uma audiência. Um ecossistema.">
        <p className="-mt-8 mb-10 max-w-2xl text-lg text-muted-foreground">Veja como criador, Network, Worlds e comunidade formam um único ecossistema.</p>
        <DemoFlow />
        <div className="mt-12"><NetworkMockup /></div>
      </Section>



      <Section id="solution" eyebrow="02 — A solução" title="Um Network. Todos os espaços que você cria.">
        <div className="mb-10 flex flex-wrap gap-x-10 gap-y-2 font-display text-3xl md:text-4xl"><span>Uma identidade.</span><span>Um ecossistema.</span><span className="italic text-gradient">Possibilidades infinitas.</span></div>
        <div className="grid gap-4 md:grid-cols-2">
          <Card><p className="font-mono text-xs text-primary">NETWORK · SUA MARCA</p><p className="mt-3 text-2xl">Uma identidade para o seu universo.</p><p className="mt-2 text-muted-foreground">Um lugar único para sua audiência acompanhar tudo.</p></Card>
          <Card><p className="font-mono text-xs text-primary-glow">WORLDS · ESPAÇOS DE CONTEÚDO</p><p className="mt-3 text-2xl">Espaços independentes para cada tema.</p><p className="mt-2 text-muted-foreground">Sua audiência escolhe onde participar dentro do seu ecossistema.</p></Card>
        </div>
      </Section>

      <Section id="worlds" eyebrow="03 — Worlds (Espaços de conteúdo)" title="Gaming na segunda. Podcast na sexta. A mesma audiência.">
        <div className="-mt-8 mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg text-muted-foreground">Worlds são espaços independentes dentro do seu ecossistema. Crie apenas os que fazem sentido para você.</p>
          <div className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
            {["Gaming", "Podcast", "Comunidade", "Educação", "Membros"].map((example) => <span key={example} className="rounded-full border border-border bg-card/60 px-3 py-1.5">{example}</span>)}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {worlds.map((w, i) => (
            <FadeIn key={w.slug} delay={i * 0.07}>
              <a href="/world" className="group block rounded-xl border border-border bg-card/60 p-5 transition hover:-translate-y-1 hover:border-primary/40">
                <div className="text-3xl">{w.emoji}</div><p className="mt-6 font-medium">{w.name}</p><p className="font-mono text-xs text-muted-foreground">{w.members} membros</p>
              </a>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section id="community" eyebrow="04 — Comunidade" title="Conversas que vivem onde o conteúdo vive.">
        <Card className="grid gap-0 p-0 md:grid-cols-[220px_1fr]">
          <div className="border-b border-border p-4 font-mono text-sm text-muted-foreground md:border-b-0 md:border-r">
            {["# avisos", "# gaming-geral", "# cortes", "# ideias-podcast", "# lab-ia"].map((c, i) => <p key={c} className={`rounded px-2 py-1.5 ${i === 1 ? "bg-secondary text-foreground" : ""}`}>{c}</p>)}
          </div>
          <div className="space-y-4 p-6 text-sm">
            {[["Host", "Ranked hoje às 21h — quem entra?"], ["nova_k", "Eu vou. Trouxe os melhores cortes da semana 🔥"], ["drift", "Podemos fazer uma live crossover Automobilismo x Gaming?"]].map(([u, m]) => (
              <div key={m} className="flex gap-3"><div className="h-8 w-8 shrink-0 rounded-full bg-brand" /><div><p className="font-medium">{u}</p><p className="text-muted-foreground">{m}</p></div></div>
            ))}
          </div>
        </Card>
      </Section>

      <Section id="analytics" eyebrow="05 — Tecnologia proprietária" title="Creator Graph™">
        <p className="-mt-8 mb-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">Tecnologia proprietária</p>
        <p className="mt-4 mb-4 font-display text-3xl italic text-muted-foreground">Descubra para onde sua audiência vai em seguida.</p>
        <p className="mb-10 max-w-2xl text-muted-foreground">Entenda como diferentes interesses se conectam dentro do seu ecossistema.</p>
                <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-4 shadow-glow md:p-8"><MiniGraph /></div>
          <div className="grid gap-3">
            {[["Evolui", "Cada novo World deixa o Creator Graph mais preciso sobre os interesses da sua audiência."], ["Só seu", "Descubra como as pessoas de Gaming, Podcast e IA se relacionam dentro da sua marca."], ["Ganha contexto", "Seu ecossistema revela conexões que canais isolados não conseguem enxergar."]].map(([title, body], i) => (
              <FadeIn key={title} delay={i * 0.1} className="h-full">
                <Card className="h-full border-primary/20">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
        <p className="mt-10 font-display text-3xl italic text-gradient md:text-4xl">A atenção é alugada. O graph é seu.</p>
        <a href="/analytics" className="mt-6 inline-block text-sm text-primary">Conheça o Creator Graph™ →</a>
      </Section>

      <section className="relative overflow-hidden border-t border-border px-6 py-40 text-center">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand opacity-10 blur-3xl" />
        <FadeIn className="relative mx-auto max-w-5xl">
          <p className="font-display text-5xl leading-tight text-muted-foreground md:text-7xl">Pare de construir ao redor das plataformas.</p>
          <p className="mt-4 font-display text-5xl italic leading-tight text-gradient md:text-7xl">Comece a construir ao redor da sua audiência.</p>
          <p className="mx-auto mt-10 max-w-xl text-lg text-muted-foreground">As melhores comunidades não pertencem às plataformas.<br />Elas pertencem aos criadores.</p>
        </FadeIn>
      </section>

      <section id="access" className="mx-auto max-w-6xl px-6 pb-32">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-12 text-center shadow-glow md:p-20">
          <div className="grid-bg absolute inset-0" />
          <div className="relative">
            <Eyebrow>06 — Criadores fundadores</Eyebrow>
            <h2 className="mt-4 font-display text-5xl md:text-7xl">Seu universo está esperando.</h2>
            {done ? <p className="mt-8 text-primary-glow">Você entrou na lista. Em breve entraremos em contato.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="mx-auto mt-8 flex max-w-lg flex-col gap-2 sm:flex-row">
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="voce@criador.com" className="flex-1 rounded-full border border-input bg-background px-5 py-3 text-sm outline-none focus:border-primary" />
                <button type="submit" className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-primary-foreground">Entrar para os Criadores Fundadores</button>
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
