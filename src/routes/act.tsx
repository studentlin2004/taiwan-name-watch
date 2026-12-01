import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";
import { Shell } from "@/components/shell";
import { letters } from "@/data/letters";

export const Route = createFileRoute("/act")({ component: Act });

function getTodayDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fillTemplate(body: string, name: string, date: string): string {
  const trimmedName = name.trim();
  let result = body.replaceAll("[日期]", date).replaceAll("[填日期]", date).replaceAll("[date]", date);
  if (trimmedName) {
    result = result.replaceAll("[你的名字]", trimmedName).replaceAll("[name]", trimmedName);
  }
  return result;
}

function Act() {
  const [today, setToday] = useState(getTodayDate);
  const [senderName, setSenderName] = useState("");
  const [draftName, setDraftName] = useState("");
  const [promptOpen, setPromptOpen] = useState(true);

  useEffect(() => {
    setToday(getTodayDate());
  }, []);

  useEffect(() => {
    if (!promptOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPromptOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [promptOpen]);

  function openPrompt() {
    setDraftName(senderName);
    setPromptOpen(true);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSenderName(draftName.trim());
    setPromptOpen(false);
  }

  return (
    <Shell>
      {promptOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sender-name-title"
        >
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md border border-ink bg-card p-6 shadow-lg"
          >
            <p className="font-mono text-xs tracking-widest text-stamp">ACTION SETUP</p>
            <h2 id="sender-name-title" className="mt-2 font-serif text-2xl font-semibold">
              你叫什麼名字？
            </h2>
            <p className="mt-2 text-sm text-muted">
              填寫後會自動帶入下方信件署名，日期已預設為今日（{today}）。只存在目前畫面，不會上傳。
            </p>
            <label className="mt-4 block">
              <span className="font-mono text-xs text-muted">署名（英文信建議填英文或拼音）</span>
              <input
                autoFocus
                type="text"
                value={draftName}
                onChange={(event) => setDraftName(event.target.value)}
                placeholder="例如：Roger Lin / 林○○"
                className="mt-2 w-full border border-line bg-paper px-3 py-3 text-base text-ink outline-none focus:border-ink"
              />
            </label>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPromptOpen(false)}
                className="border border-line bg-paper px-4 py-2.5 text-sm text-muted"
              >
                先略過
              </button>
              <button
                type="submit"
                className="border border-ink bg-ink px-5 py-2.5 text-sm text-paper"
              >
                套用
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <h1 className="font-serif text-4xl font-semibold">行動</h1>
      <p className="mt-3 max-w-2xl text-muted">
        短、附網址、附當天截圖。不要寫成代表政府，不要把沒看過的名單一起寄出。
      </p>

      <div className="mt-6 flex flex-col gap-3 border border-line bg-card px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <p>
            <span className="mr-2 font-mono text-xs text-muted">署名</span>
            <span className="font-medium">{senderName || "尚未填寫（保留方括號）"}</span>
          </p>
          <p>
            <span className="mr-2 font-mono text-xs text-muted">當日日期</span>
            <span className="font-mono">{today}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={openPrompt}
          className="border border-ink bg-paper px-3 py-2 text-xs font-medium text-ink"
        >
          修改名字
        </button>
      </div>

      <ol className="mt-4 grid gap-3 sm:grid-cols-3">
        {["打開原頁", "截圖並確認當日日期", "複製下面已帶入署名與日期的信"].map((step, index) => (
          <li key={step} className="border border-line bg-card px-4 py-4">
            <span className="font-mono text-xs text-stamp">0{index + 1}</span>
            <p className="mt-2 text-sm">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 space-y-6">
        {letters.map((letter) => (
          <LetterCard
            key={letter.id}
            title={letter.title}
            when={letter.when}
            to={letter.to}
            toNote={letter.toNote}
            subject={letter.subject}
            body={fillTemplate(letter.body, senderName, today)}
          />
        ))}
      </div>
    </Shell>
  );
}

function LetterCard({
  title,
  when,
  to,
  toNote,
  subject,
  body,
}: {
  title: string;
  when: string;
  to?: string;
  toNote?: string;
  subject: string;
  body: string;
}) {
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [body]);

  async function copy() {
    const text = `主旨：${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  async function copyRecipient() {
    if (!to) return;
    try {
      await navigator.clipboard.writeText(to);
      setCopiedEmail(true);
    } catch {
      setCopiedEmail(false);
    }
  }

  const mailtoHref = to
    ? `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : undefined;

  return (
    <article className="border border-line bg-card">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-xl font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-muted">{when}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {mailtoHref ? (
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center border border-ink bg-paper px-4 py-3 text-sm text-ink"
            >
              開啟郵件寄信
            </a>
          ) : null}
          <button
            type="button"
            onClick={copy}
            className="border border-ink bg-ink px-4 py-3 text-sm text-paper"
          >
            {copied ? "已複製" : "複製全文"}
          </button>
        </div>
      </div>
      {to || toNote ? (
        <div className="flex flex-col gap-2 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs">
            <span className="font-mono text-muted">收件：</span>
            {to ? <span className="font-mono font-medium text-ink">{to}</span> : null}
            {toNote ? (
              <span className={`text-muted ${to ? "ml-2" : ""}`}>{toNote}</span>
            ) : null}
          </div>
          {to ? (
            <button
              type="button"
              onClick={copyRecipient}
              className="self-start border border-line bg-paper px-3 py-1.5 font-mono text-xs text-ink sm:self-auto"
            >
              {copiedEmail ? "已複製信箱" : "複製信箱"}
            </button>
          ) : null}
        </div>
      ) : null}
      <p className="border-b border-line px-4 py-3 font-mono text-xs text-muted">主旨：{subject}</p>
      <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">{body}</pre>
    </article>
  );
}
