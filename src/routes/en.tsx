import { createFileRoute, Link } from "@tanstack/react-router";
import { cases, LAST_UPDATED, type WatchCase } from "@/data/cases";
import { assetUrl } from "@/lib/asset";
import { usePageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/en")({ component: English });

const CONTACT = `mailto:pilot.roger.lin@gmail.com?subject=${encodeURIComponent("Taiwan Name Watch: correction or report")}`;

function English() {
  usePageMeta();
  const verified = cases.filter((item) => item.status === "verified");
  const review = cases.filter((item) => item.status === "review");
  const closed = cases.filter((item) => item.status === "history");

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="h-1 bg-stamp" />
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="font-serif text-2xl font-semibold sm:text-3xl">Taiwan Name Watch</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <Link to="/" lang="zh-Hant" className="underline decoration-line underline-offset-4">
              中文
            </Link>
            <a href="https://pilotroger.com/en/" className="underline decoration-line underline-offset-4">
              By pilot Roger Lin
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
          Please call it Taiwan.
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          This is a public record of international documents and websites that label Taiwan as part of China. Every
          confirmed entry gives the exact wording, the page it appears on, the date we saw it and a screenshot. It
          names the publisher and the page, never a whole country. Last updated {LAST_UPDATED}.
        </p>

        <h2 className="mt-10 font-serif text-2xl font-semibold">Confirmed, still online when last checked</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {verified.map((item) => (
            <li key={item.id} className="py-6">
              <p className="font-mono text-xs text-muted">
                {item.code}, seen {item.verifiedOn}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold">{item.en.name}</h3>
              <p className="text-sm text-muted">{item.en.publisher}</p>
              <p className="mt-3 break-words font-mono text-stamp">“{item.phrase.split(" / ").join("” / “")}”</p>
              <p className="mt-3 max-w-2xl text-sm">{item.en.where}</p>
              <p className="mt-1 max-w-2xl text-sm text-muted">{item.en.note}</p>
              <p className="mt-3 flex flex-wrap gap-4 text-sm">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4"
                >
                  Original page ↗
                </a>
                {item.screenshots?.slice(0, 2).map((shot, index) => (
                  <a
                    key={shot.file}
                    href={assetUrl(shot.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-line underline-offset-4"
                  >
                    Screenshot{index > 0 ? ` ${index + 1}` : ""}, {shot.date} ↗
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>

        <ShortList title="Reported, not yet confirmed" items={review} />
        <ShortList title="Closed" items={closed} />

        <section className="mt-10 max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold">If you publish one of these pages</h2>
          <p className="mt-3 text-muted">
            Please list Taiwan as “Taiwan”. Tell us when it is changed and we will check the page, mark the entry as
            closed and say so here.{" "}
            <a href={CONTACT} className="text-ink underline decoration-line underline-offset-4">
              Email us
            </a>
            .
          </p>
          <h2 className="mt-8 font-serif text-2xl font-semibold">How entries are checked</h2>
          <p className="mt-3 text-muted">
            An entry is confirmed only after we open the public page, read the wording ourselves and save a dated
            screenshot. A program reopens most of the pages every Monday; if the wording is gone, a person checks before
            anything is marked as corrected. “Chinese Taipei” is a different matter and is not recorded here.
          </p>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-6 text-sm text-muted">
          An independent project by Roger Lin, a pilot from Taiwan. Not affiliated with any government.
        </div>
      </footer>
    </div>
  );
}

function ShortList({ title, items }: { title: string; items: WatchCase[] }) {
  if (items.length === 0) return null;
  return (
    <>
      <h2 className="mt-10 font-serif text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.id} className="py-4 text-sm">
            <p className="font-medium">
              <span className="mr-2 font-mono text-xs text-muted">{item.code}</span>
              {item.en.name}, {item.en.publisher}
            </p>
            <p className="mt-1 max-w-2xl text-muted">
              {item.en.where} {item.en.note}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
