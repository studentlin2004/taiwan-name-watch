import type { Letter, LetterField } from "../data/letters.ts";

export type LetterInput = {
  name: string;
  fields: Record<string, string>;
  /** true＝用自己今天的截圖；false＝用本站存證截圖 */
  ownShots: boolean;
  /** 「我親眼看到並截了圖」有沒有打勾 */
  confirmed: boolean;
  /** YYYY-MM-DD */
  today: string;
};

export type Segment = { text: string; state: "plain" | "filled" | "missing" };

export type RenderedLetter = {
  segments: Segment[];
  text: string;
  /** 還缺什麼，依畫面順序。空的才可以寄。 */
  missing: { target: string; message: string }[];
};

const TOKEN = /\{\{([a-z0-9:-]+)\}\}/g;

/** 檔名裡的日期就是截圖日期，例如 evidence/un-m49-2026-12-25.png */
export function dateFromFile(file: string): string {
  const hit = file.match(/(\d{4}-\d{2}-\d{2})\.[a-z]+$/);
  if (!hit) throw new Error(`檔名沒有日期：${file}`);
  return hit[1];
}

export function checkField(field: LetterField, raw: string): string | null {
  const value = raw.trim();
  if (!value) return `還沒填「${field.label}」`;
  if (field.kind === "url") {
    if (!/^https?:\/\/[^\s.]+\.[^\s]+$/i.test(value)) return "網址要從 https:// 開始，請從瀏覽器網址列複製";
    return null;
  }
  if (/chinese\s+taipei/i.test(value)) return "Chinese Taipei 是另一件事（奧運、世衛等場合的名稱），不要用這封信";
  if (!/taiwan|taipei|kaohsiung|taichung|tainan|台灣|臺灣|台北|臺北/i.test(value)) return "原文裡沒有提到台灣，請再確認";
  if (!/china|中國|中国/i.test(value)) return "原文裡沒有 China，這樣的寫法不用寄信";
  return null;
}

export function renderLetter(letter: Letter, input: LetterInput): RenderedLetter {
  const missing: RenderedLetter["missing"] = [];
  const name = input.name.trim().replace(/\s+/g, " ");
  if (!name) missing.push({ target: "name", message: "先填你的名字" });

  for (const field of letter.fields ?? []) {
    const problem = checkField(field, input.fields[field.id] ?? "");
    if (problem) missing.push({ target: `field-${field.id}`, message: problem });
  }

  const needConfirm = Boolean(letter.mustSeeYourself) || (input.ownShots && letter.attachments.length > 0);
  if (needConfirm && !input.confirmed) {
    missing.push({ target: "confirm", message: "先勾選「我親眼看到並截了圖」" });
  }

  function valueOf(token: string): { value: string; label: string } {
    if (token === "name") return { value: name, label: "你的名字" };
    if (token === "today") return { value: input.today, label: "今天日期" };
    if (token === "view") {
      if (!letter.view) throw new Error(`${letter.id} 沒有設定 view`);
      return { value: input.ownShots ? letter.view.own : letter.view.site, label: "" };
    }
    if (token.startsWith("date:")) {
      const id = token.slice(5);
      const shot = letter.attachments.find((item) => item.id === id);
      if (!shot) throw new Error(`${letter.id} 找不到附件 ${id}`);
      return { value: input.ownShots ? input.today : dateFromFile(shot.file), label: "截圖日期" };
    }
    const field = letter.fields?.find((item) => item.id === token);
    if (!field) throw new Error(`${letter.id} 不認得代號 ${token}`);
    const raw = (input.fields[token] ?? "").trim();
    return { value: checkField(field, raw) ? "" : raw, label: field.label };
  }

  const segments: Segment[] = [];
  let last = 0;
  for (const hit of letter.body.matchAll(TOKEN)) {
    if (hit.index > last) segments.push({ text: letter.body.slice(last, hit.index), state: "plain" });
    const { value, label } = valueOf(hit[1]);
    segments.push(value ? { text: value, state: "filled" } : { text: `〔${label}〕`, state: "missing" });
    last = hit.index + hit[0].length;
  }
  if (last < letter.body.length) segments.push({ text: letter.body.slice(last), state: "plain" });

  return { segments, text: segments.map((item) => item.text).join(""), missing };
}

/** 外交部表單用「字」計算；一個中文字或一個英文字母都算一個 */
export function countChars(text: string): number {
  return [...text.replace(/\r\n/g, "\n")].length;
}

/** 台灣時間的今天（YYYY-MM-DD）。用手機在國外開也不會差一天。 */
export function todayInTaipei(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(now);
}
