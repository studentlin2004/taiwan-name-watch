import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: NotFound,
});

function NotFound() {
  return (
    <Shell>
      <h1 className="font-serif text-3xl font-semibold">找不到這一頁</h1>
      <p className="mt-3 text-muted">網址可能打錯了，或這筆紀錄換了位置。</p>
      <Link to="/ledger" className="mt-4 inline-block border border-ink bg-paper px-4 py-3 text-sm">
        看完整清冊
      </Link>
    </Shell>
  );
}
