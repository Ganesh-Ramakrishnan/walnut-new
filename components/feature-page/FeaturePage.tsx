"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import {
  CheckDot,
  Eyebrow,
  Heading,
  HeroGlow,
  PrimaryButton,
  SecondaryButton,
  SIGNUP_URL,
} from "@/components/brand/ui";
import { cn } from "@/lib/utils";
import type { FeaturePageData, HeroCard, LiveCard } from "./types";

const container = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

export function FeaturePage({ data }: { data: FeaturePageData }) {
  const { hero, stats, steps, live, capabilities, governance, faqs, cta, related } = data;

  return (
    <main className="bg-surface text-ink">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative isolate overflow-hidden bg-canvas pb-16 pt-6 sm:pb-20">
        <HeroGlow />
        <div className={container}>
          <nav aria-label="Breadcrumb" className="text-[13px] text-subtle">
            <Link href="/features" className="hover:text-ink">
              Features
            </Link>
            <span className="mx-2 text-subtle/60">/</span>
            <span className="font-medium text-ink">{data.name}</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <Heading as="h1" className="mt-4">
                {hero.titleLine1}
                <br />
                <span className="text-brand">{hero.titleLine2}</span>
              </Heading>
              <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-body">
                {hero.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton href={SIGNUP_URL}>Start Free Trial</PrimaryButton>
                <SecondaryButton href="/pricing">View Pricing</SecondaryButton>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[480px] rounded-[28px] bg-gradient-to-br from-brand-soft to-brand-soft/50 p-5 sm:p-7">
              <HeroTicket card={hero.cards[0]} />
              <HeroTicket card={hero.cards[1]} className="mt-4 sm:ml-10 sm:-mt-2" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface">
        <div className={cn(container, "grid gap-8 py-10 text-center sm:grid-cols-3")}>
          {stats.map((s, i) => (
            <div key={s.label}>
              <div
                className={cn(
                  "text-[34px] font-extrabold tracking-[-0.03em]",
                  i === 0 ? "text-brand" : "text-ink",
                )}
              >
                {s.value}
              </div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
                {s.label}
              </div>
              <div className="mt-1 text-[13px] text-subtle">{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Steps ────────────────────────────────────────────── */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <div className="mx-auto max-w-[680px] text-center">
            <Eyebrow>{steps.eyebrow}</Eyebrow>
            <Heading className="mt-3">{steps.title}</Heading>
            <p className="mt-4 text-[16px] leading-relaxed text-body">{steps.description}</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {steps.items.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-line bg-canvas p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-ink">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-[17px] font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-body">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live panel (dark) ────────────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className={container}>
          <div className="rounded-3xl bg-navy p-7 sm:p-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
              {live.eyebrow}
            </p>
            <h2 className="mt-3 max-w-[560px] text-[26px] font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-[32px]">
              {live.title}
            </h2>
            <p className="mt-3 max-w-[600px] text-[15px] leading-relaxed text-[#B4BCCB]">
              {live.description}
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {live.cards.map((c) => (
                <LiveTicket key={c.title} card={c} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Capabilities ─────────────────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className={container}>
          <div className="text-center">
            <Eyebrow>{capabilities.eyebrow}</Eyebrow>
            <Heading className="mt-3">{capabilities.title}</Heading>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.items.map((c) => (
              <div key={c.title} className="border-t border-line py-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-ink">
                  {c.tag}
                </p>
                <h3 className="mt-1.5 text-[16px] font-bold text-ink">{c.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-body">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Governance ───────────────────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className={cn(container, "grid items-center gap-12 lg:grid-cols-2")}>
          <div>
            <Eyebrow>{governance.eyebrow}</Eyebrow>
            <Heading className="mt-3 whitespace-pre-line">{governance.title}</Heading>
            <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-body">
              {governance.description}
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {governance.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-ink">
                  <CheckDot className="mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-canvas p-6 shadow-[0_12px_32px_-16px_rgba(16,24,40,0.18)]">
            <p className="flex items-center gap-2 text-[12px] font-semibold text-[#067647] dark:text-[#47CD89]">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-success" />
              {governance.status.label}
            </p>
            <p className="mt-2 text-[16px] font-bold text-ink">{governance.status.title}</p>
            <dl className="mt-5 divide-y divide-line">
              {governance.status.rows.map((r) => (
                <div key={r.key} className="flex items-center justify-between py-3 text-[14px]">
                  <dt className="text-subtle">{r.key}</dt>
                  <dd className="font-semibold text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-[720px] px-5 sm:px-8">
          <Heading className="text-center">Frequently asked questions</Heading>
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="pb-16">
        <div className={container}>
          <div className="rounded-3xl bg-brand-soft px-6 py-14 text-center sm:px-12">
            <Eyebrow>{cta.eyebrow}</Eyebrow>
            <Heading className="mx-auto mt-3 max-w-[640px]">{cta.title}</Heading>
            <p className="mx-auto mt-4 max-w-[560px] text-[16px] leading-relaxed text-body">
              {cta.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PrimaryButton href={SIGNUP_URL}>Start Free Trial</PrimaryButton>
              <SecondaryButton href="/pricing">View Pricing</SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related ──────────────────────────────────────────── */}
      <section className="pb-20">
        <div className={container}>
          <h2 className="text-[18px] font-bold text-ink">Related features</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-brand-line hover:shadow-[0_10px_24px_-14px_rgba(255,105,15,0.45)]"
              >
                <span>
                  <span className="block text-[15px] font-bold text-ink">{r.title}</span>
                  <span className="mt-1 block text-[13px] text-subtle">{r.desc}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroTicket({ card, className }: { card: HeroCard; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface p-4 shadow-[0_16px_36px_-18px_rgba(16,24,40,0.28)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-[12px] font-semibold text-subtle">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-[#EEF4FF] dark:bg-[#444CE7]/15 text-[9px] font-bold text-[#3538CD] dark:text-[#A4BCFD]">
            {card.badge}
          </span>
          {card.source}
        </span>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-[#067647] dark:text-[#47CD89]">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          {card.status}
        </span>
      </div>
      <p className="mt-2.5 text-[14.5px] font-bold text-ink">{card.title}</p>
      <p className="mt-1 text-[12.5px] text-subtle">{card.meta}</p>
      <p className="mt-3 rounded-lg bg-brand-soft px-3 py-2 text-[12px] font-semibold text-brand-ink">
        {card.highlight}
      </p>
    </div>
  );
}

function LiveTicket({ card }: { card: LiveCard }) {
  return (
    <div className="flex flex-col rounded-2xl border border-white/5 bg-navy-2 p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[12px] text-[#8A94A6]">{card.source}</span>
        <span className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#47CD89]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#47CD89]" />
          {card.status}
        </span>
      </div>
      <p className="mt-2 text-[15px] font-bold text-white">{card.title}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-[#8A94A6]">{card.meta}</p>
      <p className="mt-auto border-t border-white/10 pt-3 text-[12.5px] font-semibold text-[#FDB022]">
        {card.footer}
      </p>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mt-10 divide-y divide-line border-b border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="text-[15.5px] font-semibold text-ink">{f.question}</span>
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors",
                  isOpen ? "bg-brand text-white" : "border border-line text-subtle",
                )}
              >
                {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </span>
            </button>
            {isOpen && (
              <p className="-mt-1 pb-5 pr-10 text-[14.5px] leading-relaxed text-body">{f.answer}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
