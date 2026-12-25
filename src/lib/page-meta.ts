import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { metaFor } from "@/data/meta";

/** 站內換頁時，分頁標題與網頁語言跟著換（第一次打開時已經寫在 HTML 裡） */
export function usePageMeta(): void {
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta?.title ?? "找不到這一頁｜台灣國際名稱守望 — Taiwan Name Watch";
    document.documentElement.lang = meta?.lang ?? "zh-Hant";
  }, [pathname]);
}
