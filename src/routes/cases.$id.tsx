import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { KindMark, StatusMark } from "@/components/marks";
import { ShareRow } from "@/components/share";
import { Shell } from "@/components/shell";
import { getCase } from "@/data/cases";
import { assetUrl } from "@/lib/asset";
import { useHandled } from "@/lib/handled";
import { PATROL_LABEL, usePatrol } from "@/lib/patrol";

export const Route = createFileRoute("/cases/$id")({ component: CasePage });

function CasePage() {
  const { id } = Route.useParams();
  const item = getCase(id);
  const { ids, toggle } = useHandled();
  const patrol = usePatrol();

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
  const patrolState = patrol?.results[item.id];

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
        <p className="text-sm text-stamp">
          {item.status === "verified" ? "頁面上的原文" : item.status === "review" ? "回報的原文，還沒核實" : "當時的原文"}
        </p>
        <p className="mt-2 break-words font-mono text-lg">{item.phrase}</p>
      </blockquote>

      <div className="mt-6 flex flex-wrap gap-3">
        {item.status === "verified" && item.directRecipientLabel && item.letterAnchor ? (
          <Link
            to="/act"
            hash={item.letterAnchor}
            className="inline-flex items-center justify-center border border-stamp bg-stamp px-4 py-3 text-sm font-medium text-paper"
          >
            {item.directRecipientLabel}
          </Link>
        ) : null}
        {item.status === "verified" ? (
          <Link
            to="/act"
            hash="mofa"
            className={
              item.directRecipientLabel
                ? "inline-flex items-center justify-center border border-ink bg-paper px-4 py-3 text-sm font-medium text-ink"
                : "inline-flex items-center justify-center border border-stamp bg-stamp px-4 py-3 text-sm font-medium text-paper"
            }
          >
            通報台灣外交部
          </Link>
        ) : null}
        {item.status === "review" && item.letterAnchor ? (
          <Link
            to="/act"
            hash={item.letterAnchor}
            className="inline-flex items-center justify-center border border-line bg-card px-4 py-3 text-sm text-ink"
          >
            自己看到原文後，用這封信
          </Link>
        ) : null}
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-line bg-card px-4 py-3 text-sm text-ink"
        >
          {item.status === "history" ? "打開歷史出處 ↗" : "打開原始網頁 ↗"}
        </a>
        <button
          type="button"
          onClick={() => toggle(item.id)}
          className="border border-line bg-card px-4 py-3 text-sm text-ink"
        >
          {done ? "取消已處理" : "標記我已處理"}
        </button>
      </div>

      <dl className="mt-6 divide-y divide-line border-y border-line">
        <Row term="出現在哪">{item.where}</Row>
        <Row term="人工核對">{item.checked}</Row>
        {patrol && patrolState ? (
          <Row term="自動巡檢">
            {patrol.checkedOn}　{PATROL_LABEL[patrolState]}
          </Row>
        ) : null}
        <Row term="說明">{item.summary}</Row>
        <Row term="可以做">{item.canDo}</Row>
        <Row term="不要做">{item.doNot}</Row>
      </dl>

      {item.screenshots?.map((shot) => {
        const url = assetUrl(shot.file);
        return (
          <section key={shot.file} className="mt-6 border border-line bg-card p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-stamp">存證截圖，擷取於 {shot.date}</p>
                <p className="mt-1 text-sm text-muted">{shot.caption}</p>
              </div>
              <a
                href={url}
                download={shot.downloadName}
                className="shrink-0 self-start border border-ink bg-paper px-3.5 py-2 text-sm text-ink sm:self-auto"
              >
                下載截圖
              </a>
            </div>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block border border-line bg-paper p-1.5"
              title="在新分頁看原尺寸"
            >
              <img src={url} alt={shot.caption} loading="lazy" className="max-h-[32rem] w-full object-contain" />
            </a>
          </section>
        );
      })}

      {item.status === "verified" ? (
        <div className="mt-6">
          <ShareRow
            path={`/cases/${item.id}/`}
            text={`${item.name}把台灣標成「${item.phrase}」。我們一起為台灣發聲：`}
          />
        </div>
      ) : null}
    </Shell>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-4 sm:grid-cols-[6rem_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{term}</dt>
      <dd className="text-sm leading-relaxed">{children}</dd>
    </div>
  );
}
