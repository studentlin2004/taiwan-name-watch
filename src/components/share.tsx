import { useState } from "react";
import { SITE_URL } from "@/data/meta";
import { copyText } from "@/lib/clipboard";

/** 分享按鈕：LINE、臉書、複製連結。只開分享視窗，不會自己發文。 */
export function ShareRow({ path = "/", text }: { path?: string; text: string }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const url = `${SITE_URL}${path}`;
  const link =
    "inline-flex items-center justify-center border border-line bg-paper px-3 py-2 text-sm text-ink hover:border-ink";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-muted">告訴更多人：</span>
      <a
        className={link}
        href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        分享到 LINE
      </a>
      <a
        className={link}
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        分享到臉書
      </a>
      <button
        type="button"
        className={link}
        onClick={async () => setCopied((await copyText(`${text}\n${url}`)) ? "ok" : "fail")}
      >
        {copied === "ok" ? "✓ 已複製，可以貼給朋友" : copied === "fail" ? "複製失敗，請複製上方網址" : "複製連結"}
      </button>
    </div>
  );
}
