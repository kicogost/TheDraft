import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { LogoMark } from "@/components/Logo";
import { LogoTicker } from "@/components/LogoTicker";
import { MoneyIntro } from "@/components/MoneyIntro";
import { getSubscriberCount } from "@/lib/beehiiv";
import { getAdvertisePage, getNewsletterPage, getSite } from "@/lib/content";

const site = getSite();
const copy = getAdvertisePage();

export const metadata: Metadata = {
  title: "Advertise",
  description: site.seo.advertise,
};

/**
 * The media kit. Three channels side by side, each with its numbers, the slot
 * and the rate, then the bundle, how it works and the logos. Every word,
 * number and price lives in content/advertise.json. The newsletter's headline
 * number is the live subscriber count from beehiiv.
 */
export default async function Page() {
  const count = await getSubscriberCount();
  const channels = copy.channels.map((channel) => ({
    ...channel,
    big:
      channel.big === "{count}"
        ? count
          ? count.toLocaleString("en-US")
          : ("bigFallback" in channel ? channel.bigFallback : "")
        : channel.big,
  }));

  return (
    <>
      <MoneyIntro {...copy.opening} />
      <section className="bg-accent px-5 pt-8 pb-9 text-paper sm:px-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4">
          <p className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center bg-paper text-accent">
              <LogoMark className="w-6" />
            </span>
            <span className="font-display text-2xl uppercase tracking-wide">{copy.kicker}</span>
          </p>
          <h1 className="mt-2 max-w-4xl font-display text-[clamp(34px,4.2vw,54px)] uppercase leading-[0.98] text-paper">
            {copy.title}
          </h1>
          <p className="max-w-4xl text-lg leading-relaxed">{copy.intro}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={copy.cta.href} variant="primary" size="lg" arrow>
              {copy.cta.label}
            </Button>
            <p className="font-mono text-sm tracking-wide">{copy.byline}</p>
          </div>
        </div>
      </section>

      <section className="px-5 pt-8 pb-6 sm:px-8 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <p className="label text-ash">{copy.channelsLabel}</p>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {channels.map((channel) => (
              <li
                key={channel.name}
                className="flex flex-col border-2 border-ink bg-paper shadow-[6px_6px_0_0_var(--color-ink)]"
              >
                <div className="border-b-2 border-ink bg-paper-dim px-6 pt-5 pb-4">
                  <p className="label text-ash">{channel.kicker}</p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h2 className="font-display text-3xl uppercase leading-none text-ink">{channel.name}</h2>
                    <p className="shrink-0 font-display text-3xl leading-none text-ink">
                      {channel.price}
                      <span className="ml-1.5 font-sans text-xs text-ash">{channel.per}</span>
                    </p>
                  </div>
                </div>
                <div className="px-6 pt-5 pb-4">
                  <p className="font-display text-5xl leading-none text-accent">{channel.big}</p>
                  <p className="mt-2 font-semibold text-ink">{channel.bigLabel}</p>
                </div>
                <dl className="grid grid-cols-2 gap-3 px-6 pb-5">
                  {channel.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse border-t border-line pt-3">
                      <dt className="text-sm leading-snug text-ash">{stat.label}</dt>
                      <dd className="font-mono text-lg font-semibold text-ink">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto flex flex-col gap-1 border-t-2 border-ink px-6 pt-4 pb-5">
                  <p className="font-semibold text-ink">{channel.slot}</p>
                  <p className="text-sm">{channel.slotText}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 bg-ink px-7 py-8 text-paper sm:px-9">
          <div className="flex max-w-2xl flex-[1_1_420px] flex-col gap-1">
            <p className="label text-paper-dim">{copy.bundle.kicker}</p>
            <p className="font-display text-3xl uppercase leading-tight sm:text-4xl">{copy.bundle.title}</p>
            <p className="text-paper-dim">{copy.bundle.text}</p>
          </div>
          <p className="font-display text-5xl leading-none sm:text-6xl">
            {copy.bundle.price}
            <span className="ml-2 font-sans text-base text-paper-dim">{copy.bundle.save}</span>
          </p>
        </div>
      </section>

      <section className="px-5 pt-8 pb-16 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <p className="label text-ash">{copy.stepsLabel}</p>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-ink pt-4">
                <p className="font-mono font-semibold text-accent">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-1 font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-sm">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-12 text-center text-paper sm:py-14">
        <p className="px-5 font-mono text-base font-medium sm:px-8 sm:text-lg">{copy.logosLabel}</p>
        <div className="mt-10 sm:mt-12">
          <LogoTicker logos={getNewsletterPage().logos} />
        </div>
      </section>

      <section className="bg-accent px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <div className="flex-[1_1_420px]">
            <p className="font-display text-[clamp(30px,4vw,44px)] uppercase leading-none text-paper">
              {copy.closingTitle}
            </p>
            <p className="mt-3 text-paper">{copy.closingText}</p>
          </div>
          <Button href={copy.cta.href} variant="primary" size="lg" arrow>
            {copy.cta.label}
          </Button>
        </div>
      </section>
    </>
  );
}
