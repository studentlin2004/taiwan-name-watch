import { createFileRoute, Link } from "@tanstack/react-router";
import { KindMark, StatusMark } from "@/components/marks";
import { Shell } from "@/components/shell";
import { getCase } from "@/data/cases";
import { assetUrl } from "@/lib/asset";
import { useHandled } from "@/lib/handled";

export const Route = createFileRoute("/cases/$id")({ component: CasePage });

function CasePage() {
  const { id } = Route.useParams();
  const item = getCase(id);
  const { ids, toggle } = useHandled();

  if (!item) {
    return (
      <Shell>
        <h1 className="font-serif text-3xl font-semibold">找不到這筆</h1>
        <Link to="/ledger" className="mt-4 inline-block text-sm underline">
          回清冊
        </Link>
      </Shell>
    );
  }

  const done = ids.includes(item.id);
  const screenshotUrl = item.screenshot ? assetUrl(item.screenshot.file) : undefined;

  return (
    <Shell>
      <Link to="/ledger" className="font-mono text-xs text-muted">
        清冊 / {item.code}
      </Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <StatusMark status={item.status} />
        <KindMark kind={item.kind} />
      </div>
      <h1 className="mt-3 font-serif text-4xl font-semibold">{item.name}</h1>
      <p className="mt-2 text-sm text-muted">{item.publisher}</p>

      <blockquote className="mt-6 border border-stamp bg-card px-4 py-4">
        <p className="font-mono text-xs text-stamp">頁面上的原文</p>
        <p className="mt-2 font-mono text-lg">{item.phrase}</p>
      </blockquote>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        <Row term="出現在哪">{item.where}</Row>
        <Row term="核對">{item.checked}</Row>
        <Row term="說明">{item.summary}</Row>
        <Row term="可以做">{item.canDo}</Row>
        <Row term="不要做">{item.doNot}</Row>
      </dl>

      {item.screenshot && screenshotUrl ? (
        <section className="mt-6 border border-line bg-card p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-wider text-stamp">
                原始存證截圖（核對日 {item.screenshot.date}）
              </p>
              <p className="mt-1 text-xs text-muted">{item.screenshot.caption}</p>
            </div>
            <a
              href={screenshotUrl}
              download={item.screenshot.downloadName}
              className="self-start border border-ink bg-ink px-3.5 py-2 text-xs text-paper sm:self-auto"
            >
              下載原始截圖 (.png)
            </a>
          </div>
          <a
            href={screenshotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block border border-line bg-paper p-1.5"
            title="點擊於新分頁檢視原尺寸截圖"
          >
            <img
              src={screenshotUrl}
              alt={item.screenshot.caption}
              loading="lazy"
              className="max-h-96 w-full object-contain"
            />
          </a>
        </section>
      ) : null}

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-ink bg-ink px-4 py-3 text-sm text-paper"
        >
          打開原始網頁 ↗
        </a>

        {item.status === "verified" && item.directRecipientLabel && item.letterAnchor ? (
          <Link
            to="/act"
            hash={item.letterAnchor}
            className="inline-flex items-center justify-center border border-ink bg-paper px-4 py-3 text-sm font-medium text-ink"
          >
            {item.directRecipientLabel}
          </Link>
        ) : null}

        {item.status === "verified" ? (
          <Link
            to="/act"
            hash="mofa"
            className="inline-flex items-center justify-center border border-stamp bg-stamp px-4 py-3 text-sm font-medium text-paper"
          >
            通報台灣外交部
          </Link>
        ) : (
          <Link
            to="/act"
            className="inline-flex items-center justify-center border border-line bg-card px-4 py-3 text-sm text-ink"
          >
            看信件範本
          </Link>
        )}

        <button
          type="button"
          onClick={() => toggle(item.id)}
          className="border border-line bg-card px-4 py-3 text-sm text-ink"
        >
          {done ? "取消已處理" : "標記我已處理"}
        </button>
      </div>
    </Shell>
  );
}

function Row({ term, children }: { term: string; children: string }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
      <dt className="font-mono text-xs text-muted">{term}</dt>
      <dd className="text-sm leading-relaxed">{children}</dd>
    </div>
  );
}
