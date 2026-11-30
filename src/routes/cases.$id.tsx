import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { KindMark, StatusMark } from "@/components/marks";
import { getCase } from "@/data/cases";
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

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={item.url}
          className="inline-flex items-center justify-center border border-ink bg-ink px-4 py-3 text-sm text-paper"
        >
          打開出處
        </a>
        <button
          type="button"
          onClick={() => toggle(item.id)}
          className="border border-line bg-card px-4 py-3 text-sm text-ink"
        >
          {done ? "取消已處理" : "標記我已處理"}
        </button>
        <Link to="/act" className="inline-flex items-center justify-center px-4 py-3 text-sm underline">
          看信件範本
        </Link>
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
