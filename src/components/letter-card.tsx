import { type KeyboardEvent, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import type { Letter } from "@/data/letters";
import { useActionCount } from "@/lib/actionCount";
import { assetUrl } from "@/lib/asset";
import { copyText, inAppBrowser } from "@/lib/clipboard";
import { checkField, countChars, dateFromFile, renderLetter } from "@/lib/letter";

const PRIMARY =
  "inline-flex items-center justify-center border border-stamp bg-stamp px-4 py-3 text-sm font-medium text-paper";
const SECONDARY =
  "inline-flex items-center justify-center border border-ink bg-paper px-4 py-3 text-sm text-ink";
const OFF = " opacity-45";

export function LetterCard({
  letter,
  name,
  onName,
  today,
}: {
  letter: Letter;
  name: string;
  onName: (value: string) => void;
  today: string;
}) {
  const [fields, setFields] = useState<Record<string, string>>({});
  const [ownShots, setOwnShots] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<{ tone: "stop" | "ok"; text: string } | null>(null);
  const [asked, setAsked] = useState<string | null>(null);
  const [touch, setTouch] = useState(false);
  const [inApp, setInApp] = useState<string | null>(null);
  const cardRef = useRef<HTMLElement>(null);

  const { count, acted, actedOn, recordAction } = useActionCount(letter.counterKey);
  const rendered = useMemo(
    () => renderLetter(letter, { name, fields, ownShots, confirmed, today }),
    [letter, name, fields, ownShots, confirmed, today],
  );
  const ready = rendered.missing.length === 0;
  const { channel, subject } = letter;
  const needsFile = letter.attachments.length > 0 && !ownShots;

  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches);
    setInApp(inAppBrowser());
  }, []);

  // 內容一改，之前的「已複製」就不算數，免得貼到舊的
  useEffect(() => {
    setCopied({});
    setNotice(null);
    setAsked(null);
  }, [rendered.text]);

  function stopIfMissing(): boolean {
    const first = rendered.missing[0];
    if (!first) return false;
    setNotice({ tone: "stop", text: `還不能寄：${first.message}。` });
    const target = cardRef.current?.querySelector<HTMLElement>(`[data-step="${first.target}"]`);
    target?.scrollIntoView({ block: "center", behavior: "smooth" });
    target?.focus({ preventScroll: true });
    return true;
  }

  /** 第一次按先提醒，再按一次才放行 */
  function askOnce(key: string, text: string): boolean {
    if (asked === key) return false;
    setAsked(key);
    setNotice({ tone: "stop", text });
    return true;
  }

  async function copy(key: string, text: string, done: string) {
    if (stopIfMissing()) return;
    if (await copyText(text)) {
      setCopied((prev) => ({ ...prev, [key]: true }));
      setNotice({ tone: "ok", text: done });
    } else {
      setNotice({ tone: "stop", text: "這個瀏覽器不讓網頁自動複製。請長按上面的信件內容，自己選取複製。" });
    }
  }

  /** 真正送出的那一步：檢查缺漏 → 提醒附件 → 放行並計次 */
  function onSend(event: MouseEvent | KeyboardEvent, afterText: string, needCopied?: string[]) {
    if (stopIfMissing()) {
      event.preventDefault();
      return;
    }
    if (needCopied && !needCopied.every((key) => copied[key])) {
      if (askOnce("copy", "還沒複製內容。先按前面的複製，再來開這一頁；已經複製好的話，再按一次就會打開。")) {
        event.preventDefault();
        return;
      }
    }
    if (needsFile && !downloaded) {
      if (askOnce("file", "信裡有提到附件，但你還沒下載截圖。先按上面的下載；已經有截圖的話，再按一次就會打開。")) {
        event.preventDefault();
        return;
      }
    }
    recordAction();
    setNotice({ tone: "ok", text: afterText });
  }

  /** 沒填好以前不給真的網址，按下去只會提示缺什麼 */
  function sendLink(href: string, newTab: boolean, onClick: (event: MouseEvent | KeyboardEvent) => void) {
    if (ready) {
      return newTab
        ? { href, target: "_blank", rel: "noopener noreferrer", onClick }
        : { href, onClick };
    }
    return {
      role: "button",
      tabIndex: 0,
      "aria-disabled": true,
      onClick,
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") onClick(event);
      },
    };
  }

  const remind = letter.attachments.length > 0 ? "記得把截圖拉進信裡再按傳送。" : "";
  const fullText = `${subject}\n\n${rendered.text}`;
  const bodyLen = countChars(rendered.text);
  const tooLong = channel.type === "mofa" && bodyLen > channel.bodyLimit;
  let step = 0;

  return (
    <article ref={cardRef} id={letter.id} data-letter={letter.id} className="scroll-mt-6 border border-line bg-card">
      <header className="border-b border-line px-4 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-serif text-xl font-semibold">{letter.title}</h2>
          <span className="border border-line bg-paper px-2 py-0.5 font-mono text-xs text-muted">
            {count === null ? "統計載入中" : `${count} 人次`}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-muted">{letter.when}</p>
        {letter.policyNote ? <p className="mt-1.5 text-sm text-muted">{letter.policyNote}</p> : null}
        {acted ? (
          <p className="mt-2 border border-stamp/40 bg-paper px-3 py-2 text-sm text-stamp">
            這台瀏覽器{actedOn ? `在 ${actedOn} ` : ""}已經寄過這封，不用重複寄。謝謝你。
          </p>
        ) : null}
      </header>

      {letter.sources.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-line bg-paper/40 px-4 py-3 text-sm">
          <span className="text-muted">想先自己看原頁：</span>
          {letter.sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              title={source.note}
              className="underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {source.label} ↗
            </a>
          ))}
        </div>
      ) : null}

      {letter.attachments.length > 0 ? (
        <Step n={++step} title="下載截圖">
          <fieldset className="flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
            <legend className="sr-only">要附哪一種截圖</legend>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={`shots-${letter.id}`}
                checked={!ownShots}
                onChange={() => {
                  setOwnShots(false);
                  setConfirmed(false);
                }}
              />
              用本站存證截圖（建議）
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={`shots-${letter.id}`}
                checked={ownShots}
                onChange={() => {
                  setOwnShots(true);
                  setConfirmed(false);
                }}
              />
              附我今天自己截的圖
            </label>
          </fieldset>

          {ownShots ? (
            <Confirm
              text={
                letter.attachments.length > 1
                  ? "我今天自己打開上面每一頁，親眼看到原文，並且都截了圖"
                  : "我今天自己打開原頁，親眼看到原文，並且截了圖"
              }
              checked={confirmed}
              onChange={setConfirmed}
            />
          ) : (
            <>
              {inApp ? (
                <p className="mt-3 border border-stamp px-3 py-2 text-sm text-stamp">
                  你現在是在{inApp}裡面開的，這裡通常不能下載檔案。請先按右上角選單，改用手機的瀏覽器開啟。
                </p>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                {letter.bundle ? (
                  <a
                    href={assetUrl(letter.bundle.file)}
                    download={letter.bundle.file.split("/").pop()}
                    onClick={() => setDownloaded(true)}
                    className={SECONDARY}
                  >
                    {downloaded ? "✓ 已下載" : "下載"}
                    {letter.bundle.label}
                  </a>
                ) : null}
                {letter.attachments.map((shot) => (
                  <span key={shot.file} className="inline-flex">
                    {letter.bundle ? null : (
                      <a
                        href={assetUrl(shot.file)}
                        download={shot.file.split("/").pop()}
                        onClick={() => setDownloaded(true)}
                        className={SECONDARY}
                      >
                        下載{shot.label}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setPreview(preview === shot.file ? null : shot.file)}
                      aria-expanded={preview === shot.file}
                      className={`border border-line bg-paper px-3 py-3 text-sm text-ink ${letter.bundle ? "" : "border-l-0"}`}
                    >
                      {preview === shot.file ? "收起" : letter.bundle ? `看${shot.label}` : "先看一下"}
                    </button>
                  </span>
                ))}
              </div>
              {preview ? (
                <figure className="mt-3 border border-line bg-paper p-2">
                  <img src={assetUrl(preview)} alt="存證截圖預覽" className="max-h-96 w-full object-contain" />
                  <figcaption className="mt-1 font-mono text-xs text-muted">
                    擷取日期 {dateFromFile(preview)}
                  </figcaption>
                </figure>
              ) : null}
            </>
          )}
        </Step>
      ) : null}

      <Step n={++step} title="填名字，看一遍信">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-muted">你的名字（放在信尾；英文信建議寫英文）</span>
            <input
              data-step="name"
              type="text"
              value={name}
              maxLength={40}
              autoComplete="name"
              onChange={(event) => onName(event.target.value)}
              placeholder="例如 Wang Hsiao-ming 或 王小明"
              className="mt-1 w-full border border-ink bg-paper px-3 py-3 text-base text-ink outline-none focus:border-stamp"
            />
          </label>
          {letter.fields?.map((field) => {
            const value = fields[field.id] ?? "";
            const problem = value.trim() ? checkField(field, value) : null;
            return (
              <label key={field.id} className="block text-sm">
                <span className="text-muted">
                  {field.label}（{field.hint}）
                </span>
                <input
                  data-step={`field-${field.id}`}
                  type={field.kind === "url" ? "url" : "text"}
                  value={value}
                  maxLength={300}
                  onChange={(event) => setFields((prev) => ({ ...prev, [field.id]: event.target.value }))}
                  placeholder={field.placeholder}
                  className="mt-1 w-full border border-ink bg-paper px-3 py-3 text-base text-ink outline-none focus:border-stamp"
                />
                {problem ? <span className="mt-1 block text-sm text-stamp">{problem}</span> : null}
              </label>
            );
          })}
        </div>
        <p className="mt-1 text-xs text-muted">只留在這個畫面，不會上傳，也不會存起來。</p>
        {letter.mustSeeYourself ? (
          <Confirm text={letter.mustSeeYourself} checked={confirmed} onChange={setConfirmed} />
        ) : null}

        <div className="mt-3 border border-line bg-paper">
          <p className="border-b border-line px-4 py-2 text-sm">
            <span className="text-muted">主旨：</span>
            <span data-testid="subject">{subject}</span>
          </p>
          <div data-testid="body" className="whitespace-pre-wrap break-words px-4 py-4 text-sm leading-relaxed">
            {rendered.segments.map((segment, index) =>
              segment.state === "plain" ? (
                <span key={index}>{segment.text}</span>
              ) : (
                <mark
                  key={index}
                  className={
                    segment.state === "missing"
                      ? "bg-stamp px-1 text-paper"
                      : `bg-transparent font-medium text-ink underline decoration-stamp decoration-2 underline-offset-4 ${/^\d{4}-\d{2}-\d{2}$/.test(segment.text) ? "whitespace-nowrap" : ""}`
                  }
                >
                  {segment.text}
                </mark>
              ),
            )}
          </div>
        </div>
        {channel.type === "mofa" ? (
          <p className={`mt-2 text-sm ${tooLong ? "text-stamp" : "text-muted"}`}>
            主旨 {countChars(subject)}／{channel.subjectLimit} 字，內容 {bodyLen}／{channel.bodyLimit} 字
            {tooLong ? "，超過上限，請把名字縮短" : "，沒有超過外交部表單上限"}。
          </p>
        ) : null}
      </Step>

      <Step n={++step} title="寄出">
        <div className="flex flex-wrap gap-2">
          {channel.type === "email" ? (
            <EmailButtons touch={touch}>
              {(kind) =>
                kind === "gmail" ? (
                  <a
                    key="gmail"
                    data-testid="gmail"
                    className={(touch ? SECONDARY : PRIMARY) + (ready ? "" : OFF)}
                    {...sendLink(
                      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(channel.to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(rendered.text)}`,
                      true,
                      (event) => onSend(event, `已打開 Gmail。${remind}`),
                    )}
                  >
                    用 Gmail 寄 ↗
                  </a>
                ) : (
                  <a
                    key="mailto"
                    data-testid="mailto"
                    className={(touch ? PRIMARY : SECONDARY) + (ready ? "" : OFF)}
                    {...sendLink(
                      `mailto:${channel.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(rendered.text.replace(/\n/g, "\r\n"))}`,
                      false,
                      (event) => onSend(event, `正在打開郵件程式。${remind}`),
                    )}
                  >
                    用手機或電腦的郵件程式寄
                  </a>
                )
              }
            </EmailButtons>
          ) : null}

          {channel.type === "mofa" ? (
            <>
              <a
                data-testid="open-form"
                className={PRIMARY + (ready ? "" : OFF)}
                {...sendLink(channel.url, true, (event) =>
                  onSend(
                    event,
                    "已在新分頁打開外交部信箱。驗證好信箱、看到表單後，回到這一頁按 2、3 複製貼上，再上傳附件。",
                  ),
                )}
              >
                1. 打開外交部信箱 ↗
              </a>
              <button
                type="button"
                data-testid="copy-subject"
                className={SECONDARY + (ready ? "" : OFF)}
                onClick={() => copy("subject", subject, "主旨複製好了，貼到表單的主旨欄，再回來按 3。")}
              >
                {copied.subject ? "✓ 已複製主旨" : "2. 複製主旨"}
              </button>
              <button
                type="button"
                data-testid="copy-body"
                className={SECONDARY + (ready ? "" : OFF)}
                onClick={() => copy("body", rendered.text, "內容複製好了，貼到表單的內容欄，最後上傳附件再送出。")}
              >
                {copied.body ? "✓ 已複製內容" : "3. 複製內容"}
              </button>
            </>
          ) : null}

          {channel.type === "form" || channel.type === "copy" ? (
            <button
              type="button"
              data-testid="copy-full"
              className={(channel.type === "copy" ? PRIMARY : SECONDARY) + (ready ? "" : OFF)}
              onClick={() =>
                copy(
                  "full",
                  fullText,
                  channel.type === "copy" ? "全文複製好了，貼到該公司的客服信箱或表單。" : "全文複製好了，接著打開官方頁貼上。",
                )
              }
            >
              {copied.full ? "✓ 已複製全文" : channel.type === "copy" ? "複製全文" : "1. 複製全文"}
            </button>
          ) : null}
          {channel.type === "form" ? (
            <a
              data-testid="open-form"
              className={PRIMARY + (ready ? "" : OFF)}
              {...sendLink(channel.url, true, (event) =>
                onSend(event, `已打開官方頁，把剛才複製的信貼上。${remind}`, ["full"]),
              )}
            >
              2. {channel.button} ↗
            </a>
          ) : null}
          {channel.type === "email" ? (
            <button
              type="button"
              data-testid="copy-full"
              className={SECONDARY + (ready ? "" : OFF)}
              onClick={() => copy("full", fullText, `全文複製好了。收件人是 ${channel.to}。`)}
            >
              {copied.full ? "✓ 已複製全文" : "複製全文"}
            </button>
          ) : null}
        </div>

        <p
          role="status"
          data-testid="notice"
          className={`mt-3 text-sm ${notice?.tone === "stop" ? "font-medium text-stamp" : "text-ink"}`}
        >
          {notice?.text ?? (ready ? "" : `還差：${rendered.missing.map((item) => item.message).join("、")}。`)}
        </p>

        <div className="mt-2 space-y-1 text-sm text-muted">
          {channel.type === "email" ? (
            <p>
              收件人：
              <button
                type="button"
                title="按一下複製信箱"
                className="font-mono text-ink underline decoration-line underline-offset-4"
                onClick={async () => {
                  const ok = await copyText(channel.to);
                  setNotice({ tone: ok ? "ok" : "stop", text: ok ? "信箱複製好了。" : "複製不了，請自己抄下信箱。" });
                }}
              >
                {channel.to}
              </button>
              <span className="block">{channel.note}</span>
            </p>
          ) : null}
          {channel.type === "form" || channel.type === "copy" ? <p>{channel.note}</p> : null}
          {channel.type === "mofa" ? (
            <>
              <p>{channel.requiredNote}</p>
              <p>{channel.attachmentNote}</p>
            </>
          ) : null}
          {!acted ? (
            <p>
              用別的方式寄出了？
              <button
                type="button"
                className="ml-1 text-stamp underline decoration-line underline-offset-4"
                onClick={recordAction}
              >
                記一次
              </button>
            </p>
          ) : null}
        </div>
      </Step>
    </article>
  );
}

function EmailButtons({
  touch,
  children,
}: {
  touch: boolean;
  children: (kind: "gmail" | "mailto") => ReactNode;
}) {
  return <>{touch ? [children("mailto"), children("gmail")] : [children("gmail"), children("mailto")]}</>;
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-4 py-4 last:border-b-0">
      <h3 className="mb-3 flex items-baseline gap-2 text-base font-medium">
        <span className="font-mono text-sm text-stamp">{n}</span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function Confirm({
  text,
  checked,
  onChange,
}: {
  text: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="mt-3 flex items-start gap-2 border border-ink bg-paper px-3 py-3 text-sm">
      <input
        data-step="confirm"
        type="checkbox"
        className="mt-1"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {text}
    </label>
  );
}
