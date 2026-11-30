import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { letters } from "@/data/letters";

export const Route = createFileRoute("/act")({ component: Act });

function Act() {
  return (
    <Shell>
      <h1 className="font-serif text-4xl font-semibold">行動</h1>
      <p className="mt-3 max-w-2xl text-muted">
        短、附網址、附當天截圖。不要寫成代表政府，不要把沒看過的名單一起寄出。
      </p>
      <ol className="mt-6 grid gap-3 sm:grid-cols-3">
        {["打開原頁", "截圖並記日期", "複製下面的信，改掉方括號"].map((step, index) => (
          <li key={step} className="border border-line bg-card px-4 py-4">
            <span className="font-mono text-xs text-stamp">0{index + 1}</span>
            <p className="mt-2 text-sm">{step}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 space-y-6">
        {letters.map((letter) => (
          <LetterCard key={letter.id} title={letter.title} when={letter.when} subject={letter.subject} body={letter.body} />
        ))}
      </div>
    </Shell>
  );
}

function LetterCard({
  title,
  when,
  subject,
  body,
}: {
  title: string;
  when: string;
  subject: string;
  body: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = `主旨：${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="border border-line bg-card">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted">{when}</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="border border-ink bg-ink px-4 py-3 text-sm text-paper"
        >
          {copied ? "已複製" : "複製全文"}
        </button>
      </div>
      <p className="border-b border-line px-4 py-3 font-mono text-xs text-muted">主旨：{subject}</p>
      <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">{body}</pre>
    </article>
  );
}
