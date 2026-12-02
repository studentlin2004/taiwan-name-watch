import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";
import { ActionSummaryBanner } from "@/components/action-banner";
import { HistoryCollapsibleRow } from "@/components/history-row";
import { Shell } from "@/components/shell";
import { cases, SNAPSHOT } from "@/data/cases";
import { type Letter, letters } from "@/data/letters";
import { useActionCount } from "@/lib/actionCount";
import { assetUrl } from "@/lib/asset";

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
  let result = body
    .replaceAll("[日期]", date)
    .replaceAll("[填日期]", date)
    .replaceAll("[date]", date);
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

  const historyCases = cases.filter((item) => item.status === "history");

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
              填寫後會自動帶入下方信件署名並即時計算外交部表單字數，日期已預設為今日（{today}）。只存在目前畫面，不會上傳。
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
        短、附原始連結、附當日存證截圖。不要寫成代表政府，不要把沒核對過的名單一起寄出。
      </p>

      <div className="mt-6">
        <ActionSummaryBanner mode="act" />
      </div>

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
          <p>
            <span className="mr-2 font-mono text-xs text-muted">最近巡檢</span>
            <span className="font-mono">{SNAPSHOT}（每週一自動複查）</span>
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
        {[
          "點開下方原始連結確認現況（或下載本站存證截圖）",
          "直接寄信給該機構，要求改為 Taiwan",
          "同步附截圖送交台灣外交部民意信箱請外館協處",
        ].map((step, index) => (
          <li key={step} className="border border-line bg-card px-4 py-4">
            <span className="font-mono text-xs text-stamp">0{index + 1}</span>
            <p className="mt-2 text-sm">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-4 border border-line bg-card px-4 py-3 text-xs leading-relaxed text-muted">
        <strong className="font-medium text-ink">為何採「寄給該機構 ＋ 通報台灣外交部」雙按鈕，而不寄給外國政府？</strong>{" "}
        民間網站與企業並非外國政府機關，歐美民主國家政府依法無權命令民間網站修改地名；直接向出版機構反映並請我國外交部／駐外館處正式交涉最有效。未來若查獲「外國政府官方網站」本身標註錯誤，該案例才會列出向該國政府申訴的按鈕。
      </div>

      <div className="mt-8 space-y-8">
        {letters.map((letter) => (
          <LetterCard
            key={letter.id}
            letter={letter}
            filledBody={fillTemplate(letter.body, senderName, today)}
          />
        ))}
      </div>

      {historyCases.length > 0 ? (
        <section className="mt-12 border-t border-line pt-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-serif text-2xl font-semibold">已結案／無須再寄信的舊紀錄</h2>
            <p className="font-mono text-xs text-muted">已自動收合為單行，點擊可展開歷史檔案</p>
          </div>
          <p className="mt-2 text-sm text-muted">
            以下案例已改正或屬歷史文件，請勿再寄出抗議信。現行案例一旦經每週巡檢確認改正，也會移入此處單行封存。
          </p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {historyCases.map((item) => (
              <HistoryCollapsibleRow key={item.id} item={item} />
            ))}
          </ul>
        </section>
      ) : null}
    </Shell>
  );
}

function LetterCard({
  letter,
  filledBody,
}: {
  letter: Letter;
  filledBody: string;
}) {
  const { id, counterKey, title, when, to, toNote, secondaryJump, targetPolicyNote, sources, screenshots, mofaSpec, subject } =
    letter;
  const [copiedFull, setCopiedFull] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openPreviews, setOpenPreviews] = useState<Record<string, boolean>>({});

  const { count, acted, recordAction } = useActionCount(counterKey);

  useEffect(() => {
    setCopiedFull(false);
    setCopiedBody(false);
  }, [filledBody]);

  async function copyFull() {
    const text = `主旨：${subject}\n\n${filledBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFull(true);
      recordAction();
    } catch {
      setCopiedFull(false);
    }
  }

  async function copySubjectOnly() {
    try {
      await navigator.clipboard.writeText(subject);
      setCopiedSubject(true);
    } catch {
      setCopiedSubject(false);
    }
  }

  async function copyBodyOnly() {
    try {
      await navigator.clipboard.writeText(filledBody);
      setCopiedBody(true);
      recordAction();
    } catch {
      setCopiedBody(false);
    }
  }

  async function copyRecipient() {
    if (!to) return;
    try {
      await navigator.clipboard.writeText(to);
      setCopiedEmail(true);
      recordAction();
    } catch {
      setCopiedEmail(false);
    }
  }

  function togglePreview(file: string) {
    setOpenPreviews((prev) => ({ ...prev, [file]: !prev[file] }));
  }

  const mailtoHref = to
    ? `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(filledBody)}`
    : undefined;

  const gmailHref = to
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(filledBody)}`
    : undefined;

  const subjectLen = subject.length;
  const bodyLen = filledBody.length;
  const subjectOver = mofaSpec ? subjectLen > mofaSpec.subjectLimit : false;
  const bodyOver = mofaSpec ? bodyLen > mofaSpec.bodyLimit : false;

  return (
    <article id={id} className="scroll-mt-6 border border-line bg-card">
      <div className="flex flex-col gap-4 border-b border-line px-4 py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-serif text-xl font-semibold">{title}</h2>
              <span className="border border-line bg-paper px-2 py-0.5 font-mono text-xs text-muted">
                {count === null ? "統計載入中" : `已有 ${count} 人次響應`}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-muted">{when}</p>
          </div>

          <button
            type="button"
            onClick={recordAction}
            disabled={acted}
            title="匿名記錄一次行動響應（同一瀏覽器僅計算一次，不傳送個資）"
            className={
              acted
                ? "self-start border border-line bg-paper px-3 py-1.5 font-mono text-xs text-muted"
                : "self-start border border-stamp bg-paper px-3 py-1.5 font-mono text-xs text-stamp hover:bg-stamp hover:text-paper"
            }
          >
            {acted ? "✓ 已計入響應" : "我已寄出 +1"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {gmailHref ? (
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={recordAction}
              className="inline-flex items-center justify-center border border-ink bg-ink px-4 py-2.5 text-sm text-paper"
            >
              用 Gmail 網頁版寄信 ↗
            </a>
          ) : null}

          {mailtoHref ? (
            <a
              href={mailtoHref}
              onClick={recordAction}
              className="inline-flex items-center justify-center border border-ink bg-paper px-4 py-2.5 text-sm text-ink"
            >
              開啟系統郵件 App
            </a>
          ) : null}

          {mofaSpec ? (
            <>
              <button
                type="button"
                onClick={copySubjectOnly}
                className="border border-ink bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                {copiedSubject ? "✓ 已複製主旨" : "1. 複製主旨"}
              </button>
              <button
                type="button"
                onClick={copyBodyOnly}
                className="border border-ink bg-paper px-3.5 py-2.5 text-sm text-ink"
              >
                {copiedBody ? "✓ 已複製內容" : "2. 複製信件內容"}
              </button>
              <a
                href={mofaSpec.entryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={recordAction}
                className="inline-flex items-center justify-center border border-stamp bg-stamp px-4 py-2.5 text-sm font-medium text-paper"
              >
                3. 前往外交部民意信箱 ↗
              </a>
            </>
          ) : (
            <button
              type="button"
              onClick={copyFull}
              className="border border-ink bg-paper px-4 py-2.5 text-sm text-ink"
            >
              {copiedFull ? "✓ 已複製全文" : "複製全文"}
            </button>
          )}

          {secondaryJump ? (
            <a
              href={secondaryJump.href}
              className="inline-flex items-center justify-center border border-stamp bg-paper px-4 py-2.5 text-sm font-medium text-stamp"
            >
              {secondaryJump.label}
            </a>
          ) : null}
        </div>
      </div>

      {targetPolicyNote ? (
        <div className="border-b border-line bg-paper/60 px-4 py-2.5 text-xs text-muted">
          {targetPolicyNote}
        </div>
      ) : null}

      {sources?.length || screenshots?.length ? (
        <div className="space-y-3 border-b border-line bg-paper/40 px-4 py-4">
          <p className="font-mono text-xs tracking-wider text-stamp">
            原始連結與存證截圖（可直接下載作為信件／外交部申訴附件）
          </p>

          {sources?.length ? (
            <div className="flex flex-wrap gap-2">
              {sources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={src.note}
                  className="inline-flex items-center gap-1.5 border border-ink bg-card px-3 py-2 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                >
                  <span>{src.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : null}

          {screenshots?.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {screenshots.map((shot) => {
                const url = assetUrl(shot.file);
                const isOpen = Boolean(openPreviews[shot.file]);
                return (
                  <div key={shot.file} className="border border-line bg-card p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-ink">{shot.label}</p>
                        <p className="mt-0.5 font-mono text-[11px] text-muted">
                          擷取日期：{shot.date}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-muted">PNG</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{shot.caption}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={url}
                        download={shot.downloadName}
                        className="inline-flex items-center justify-center border border-ink bg-ink px-3 py-1.5 text-xs text-paper"
                      >
                        下載原始截圖
                      </a>
                      <button
                        type="button"
                        onClick={() => togglePreview(shot.file)}
                        className="border border-line bg-paper px-3 py-1.5 text-xs text-ink"
                      >
                        {isOpen ? "收合截圖預覽" : "預覽截圖"}
                      </button>
                    </div>
                    {isOpen ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block border border-line bg-paper p-1"
                        title="點擊於新分頁開啟原尺寸截圖"
                      >
                        <img
                          src={url}
                          alt={shot.caption}
                          loading="lazy"
                          className="max-h-72 w-full object-contain"
                        />
                      </a>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      {mofaSpec ? (
        <div className="space-y-2 border-b border-line bg-paper/60 px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono font-medium text-ink">外交部表單規格檢核：</span>
            <span
              className={`border px-2 py-0.5 font-mono ${
                subjectOver ? "border-stamp text-stamp" : "border-line bg-card text-ink"
              }`}
            >
              主旨 {subjectLen} / {mofaSpec.subjectLimit} 字
            </span>
            <span
              className={`border px-2 py-0.5 font-mono ${
                bodyOver ? "border-stamp text-stamp" : "border-line bg-card text-ink"
              }`}
            >
              信件內容 {bodyLen} / {mofaSpec.bodyLimit} 字（含標點）
            </span>
          </div>
          <p className="leading-relaxed text-muted">{mofaSpec.requiredNote}</p>
          <p className="leading-relaxed text-muted">{mofaSpec.attachmentNote}</p>
        </div>
      ) : null}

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
      <pre className="overflow-x-auto whitespace-pre-wrap px-4 py-4 font-sans text-sm leading-relaxed">
        {filledBody}
      </pre>
    </article>
  );
}
