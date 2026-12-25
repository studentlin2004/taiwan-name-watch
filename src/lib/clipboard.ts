/** 複製文字。臉書、LINE 內建瀏覽器常擋新式複製，所以多一個舊式後備。回傳有沒有成功。 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // 改用後備
  }
  try {
    const box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.top = "0";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    box.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    box.remove();
    return ok;
  } catch {
    return false;
  }
}

/** 是不是在臉書、LINE、Instagram 裡面開的（這些地方通常不能下載檔案） */
export function inAppBrowser(): string | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent;
  if (/FBAN|FBAV|FB_IAB/.test(ua)) return "臉書";
  if (/Line\//i.test(ua)) return "LINE";
  if (/Instagram/.test(ua)) return "Instagram";
  return null;
}
