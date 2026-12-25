import { cases } from "@/data/cases";
import { usePatrol } from "@/lib/patrol";

/** 首頁那一行：最近一次自動巡檢看到什麼。讀不到資料就只說明規則，不顯示日期。 */
export function PatrolLine() {
  const patrol = usePatrol();
  if (!patrol) return <>程式每週一會打開已核實的頁面，比對原文還在不在。</>;

  const states = cases.filter((item) => item.status === "verified").map((item) => patrol.results[item.id]);
  const present = states.filter((state) => state === "present").length;
  const changed = states.filter((state) => state === "changed").length;
  const manual = states.length - present - changed;
  return (
    <>
      自動巡檢 {patrol.checkedOn}：{present} 筆仍未改正
      {changed > 0 ? `，${changed} 筆沒看到原文、確認中` : ""}
      {manual > 0 ? `，${manual} 筆由人工核對` : ""}。
    </>
  );
}
