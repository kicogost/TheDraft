import type { Metadata } from "next";
import { CountUp } from "@/components/CountUp";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { LogoMark } from "@/components/Logo";
import { TiltCard } from "@/components/TiltCard";
import { LogoTicker } from "@/components/LogoTicker";
import { ResourceForm } from "@/components/ResourceForm";
import { getSubscriberCount, listPosts } from "@/lib/beehiiv";
import { getNewsletterPage, getSite } from "@/lib/content";

const site = getSite();
const copy = getNewsletterPage();

export const metadata: Metadata = {
  title: { absolute: "The Draft · Francisco Gost" },
  description: site.seo.newsletter,
};

/**
 * The homepage is the newsletter, as on Big Desk Energy. It is the link in
 * every bio and at the end of every post (/newsletter redirects here with its
 * query intact, so tagged links keep their attribution). Someone arriving
 * already decided to look, so the page is one screen with one field, laid out
 * after the Big Desk Energy landing page: masthead, byline, one line on what
 * it is, the form, then a band of who reads it. On a 1440 by 900 screen all
 * of it, logo strip included, sits above the fold, and the footer below it.
 *
 * The form is the same ResourceForm as before, so the signup still goes
 * through /api/resource, the playbook still arrives first and /thank-you
 * still runs the stage question.
 */
export default async function Page() {
  // Live from beehiiv, refreshed weekly (see getSubscriberCount).
  const [count, posts] = await Promise.all([getSubscriberCount(), listPosts()]);
  const latest = posts[0];
  const [readersBefore, readersAfter] = copy.readersLine.split("{count}");

  return (
    // Fills the screen below the nav so the footer starts under the fold.
    // The orange hero takes the spare height and centres its content in it.
    <div className="flex min-h-[calc(100svh-4rem)] flex-col">
      <EnvelopeIntro {...copy.intro} />
      <section className="flex flex-1 flex-col justify-center bg-accent px-5 pb-14 pt-10 text-paper sm:px-8 sm:pb-16 sm:pt-11">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <TiltCard>
          <h1 className="flex items-center gap-4 border-2 border-ink bg-paper px-5 py-4 shadow-[6px_6px_0_0_var(--color-ink)] sm:px-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-accent text-paper sm:h-14 sm:w-14">
              <LogoMark className="w-7 sm:w-8" />
            </span>
            <span className="font-display text-4xl uppercase leading-none tracking-wide text-ink sm:text-5xl">
              {copy.title}
            </span>
          </h1>
          </TiltCard>

          <p className="mt-10 font-mono text-sm">{copy.byline}</p>
          <p className="mt-4 font-mono text-base leading-snug sm:text-lg">{copy.lead}</p>

          <div className="mt-12 w-full max-w-xl border-2 border-ink bg-paper p-1.5 text-left">
            <ResourceForm
              slug={site.newsletter.offerSlug}
              source="newsletter"
              submitLabel={copy.submitLabel}
              layout="inline"
            />
          </div>

          <p className="mt-6 font-mono text-xs sm:text-sm">{copy.offer}</p>

          {latest ? (
            <a
              href={latest.url}
              className="group mt-8 inline-flex max-w-full items-center gap-3 border-2 border-ink bg-paper px-3 py-2 text-left font-mono text-xs text-ink shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] sm:text-sm"
            >
              <span className="shrink-0 bg-accent px-2 py-0.5 uppercase tracking-[0.15em] text-paper">
                {copy.latestLabel}
              </span>
              <span className="truncate">{latest.title}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          ) : null}
        </div>
      </section>

      <section className="border-b border-paper/15 bg-ink pt-12 pb-16 text-center text-paper sm:pt-[52px] sm:pb-[76px]">
        <h2 className="px-6 font-sans text-[clamp(25px,3.6vw,40px)] leading-[1.25] font-extrabold tracking-[-0.035em] text-paper normal-case">
          {count ? (
            <>
              {readersBefore}
              <CountUp value={count} />
              {readersAfter}
            </>
          ) : (
            copy.readersLineNoCount
          )}
        </h2>
        <div className="mt-[38px]">
          <LogoTicker logos={copy.logos} />
        </div>
      </section>
    </div>
  );
}
