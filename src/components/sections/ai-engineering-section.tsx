import { aiEngineering, aiEngineeringCopy } from "@/content/portfolio/ai-engineering";
import type { Locale } from "@/content/portfolio/types";

function formatIssueDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function AiEngineeringSection({ locale }: { locale: Locale }) {
  const copy = aiEngineeringCopy[locale];
  const levelLabels = {
    Advanced: copy.levelAdvanced,
    Intermediate: copy.levelIntermediate,
    Introductory: copy.levelIntroductory,
  };

  return (
    <section
      aria-labelledby="ai-engineering-title"
      className="mx-auto w-full max-w-6xl scroll-mt-28 border-t border-white/10 px-4 py-16 sm:px-6 lg:px-8"
      id="ai-engineering"
    >
      <div className="mb-10 max-w-3xl" data-reveal="" data-reveal-target="ai-engineering-heading">
        <h2
          className="text-4xl font-semibold tracking-normal text-zinc-50 sm:text-5xl"
          id="ai-engineering-title"
        >
          {aiEngineering.heading}
        </h2>
      </div>

      <article
        aria-labelledby="ai-gear-title"
        className="grid gap-6 border-t border-white/10 py-8 sm:py-10 lg:grid-cols-[7rem_minmax(0,1fr)_minmax(12rem,0.5fr)] lg:gap-10"
        data-reveal=""
        data-reveal-target="ai-gear"
      >
        <time className="font-mono text-sm text-zinc-400 lg:pt-1" dateTime={aiEngineering.gear.year}>
          {aiEngineering.gear.year}
        </time>
        <div className="min-w-0">
          <h3 className="text-2xl font-semibold tracking-normal text-zinc-50 sm:text-3xl" id="ai-gear-title" translate="no">
            {aiEngineering.gear.title}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
            {aiEngineering.gear.description[locale]}
          </p>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400" id="ai-gear-results">
            {copy.gearResults}
          </p>
          <ul aria-labelledby="ai-gear-results" className="mt-3 divide-y divide-white/[0.08] border-t border-white/[0.08]">
            {aiEngineering.gear.results.map((result) => (
              <li className="flex min-w-0 items-baseline justify-between gap-4 py-3 text-sm leading-6" key={result.name}>
                <span className="min-w-0 text-zinc-300">{result.name}</span>
                <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-zinc-100">
                  {result.score}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <aside className="min-w-0 border-t border-white/[0.08] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-1">
          <h4 className="text-lg font-semibold text-zinc-100" translate="no">
            {aiEngineering.paintAgent.title}
          </h4>
          <p className="mt-3 text-sm leading-7 text-zinc-300">
            {aiEngineering.paintAgent.summary[locale]}
          </p>
          <p className="mt-3 text-xs leading-6 text-zinc-400">
            {aiEngineering.paintAgent.environment[locale]}
          </p>
        </aside>
      </article>

      <section aria-labelledby="ai-capabilities-title" className="border-t border-white/10 py-8 sm:py-10">
        <h3
          className="text-2xl font-semibold tracking-normal text-zinc-50 sm:text-3xl"
          data-reveal=""
          data-reveal-target="ai-capabilities-heading"
          id="ai-capabilities-title"
        >
          {copy.capabilitiesHeading}
        </h3>
        <div className="mt-6 grid gap-x-10 md:grid-cols-2" data-reveal="" data-reveal-target="ai-capabilities-list">
          {aiEngineering.capabilities.map((capability) => (
            <div className="min-w-0 border-t border-white/[0.08] py-4" key={capability.id}>
              <h4 className="text-base font-semibold leading-6 text-zinc-100">
                {capability.title[locale]}
              </h4>
              <p className="mt-2 max-w-lg text-sm leading-7 text-zinc-300">
                {capability.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="ai-credentials-title" className="border-t border-white/10 pt-8 sm:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="" data-reveal-target="ai-credentials-heading">
          <h3 className="text-2xl font-semibold tracking-normal text-zinc-50 sm:text-3xl" id="ai-credentials-title">
            {copy.credentialsHeading}
          </h3>
          <a
            className="inline-flex min-h-11 items-center border-b border-white/20 text-sm font-medium text-zinc-300 transition-colors hover:border-white/50 hover:text-zinc-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-100"
            href={aiEngineering.credlyProfile}
            rel="noopener noreferrer"
            target="_blank"
          >
            {copy.credentialsLink}
            <span className="sr-only">, {copy.externalSuffix}</span>
          </a>
        </div>
        <ol className="mt-6 border-t border-white/10">
          {aiEngineering.credentials.map((credential) => (
            <li
              className="grid min-w-0 gap-2 border-b border-white/10 py-6 last:border-b-0 sm:py-7 lg:grid-cols-[7rem_minmax(0,1fr)_minmax(12rem,0.35fr)] lg:gap-10"
              data-reveal=""
              data-reveal-target={`ai-credential-${credential.id}`}
              key={credential.id}
            >
              <time className="font-mono text-xs text-zinc-400 lg:pt-1" dateTime={credential.issued}>
                {formatIssueDate(credential.issued, locale)}
              </time>
              <div className="min-w-0">
                <h4 className="text-xl font-semibold leading-7 text-zinc-50 sm:text-2xl sm:leading-8" translate="no">
                  {credential.url ? (
                    <a
                      className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-100"
                      href={credential.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {credential.name}
                      <span className="sr-only">, {copy.externalSuffix}</span>
                    </a>
                  ) : (
                    credential.name
                  )}
                </h4>
              </div>
              <p className="text-sm text-zinc-300 lg:pt-1">
                {levelLabels[credential.level]}
                <span className="mt-1 block text-xs text-zinc-400">{copy.credentialsIssuer}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>
    </section>
  );
}
