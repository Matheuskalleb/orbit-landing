import { motion } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

export const worlds = [
  { slug: "gaming", name: "Gaming", emoji: "🎮", members: "48.2K", color: "#a78bfa" },
  { slug: "podcast", name: "Podcast", emoji: "🎙️", members: "21.7K", color: "#fb7185" },
  { slug: "ia", name: "IA", emoji: "🧠", members: "33.9K", color: "#38bdf8" },
  { slug: "automobilismo", name: "Automobilismo", emoji: "🏎️", members: "15.4K", color: "#facc15" },
  { slug: "educacao", name: "Educação", emoji: "📚", members: "12.8K", color: "#34d399" },
] as const;

export function Card({ children, className = "" }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`rounded-2xl border border-border bg-card p-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{children}</p>;
}

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55, delay }}>{children}</motion.div>;
}

export function TopNav() {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <a href="#top" className="font-display text-2xl font-bold">ORBIT</a>
      <a href="#access" className="rounded-full border border-border px-4 py-2 text-sm">Começar agora</a>
    </nav>
  );
}
