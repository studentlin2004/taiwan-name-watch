import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { routeTree } from "./routeTree.gen";

export { pages, SITE_URL } from "./data/meta";

/** 給 scripts/prerender.mjs 用：把一頁畫成靜態 HTML，搜尋引擎和分享預覽才讀得到內容 */
export async function render(path: string, basepath: string): Promise<string> {
  const router = createRouter({
    routeTree,
    basepath,
    history: createMemoryHistory({ initialEntries: [`${basepath.replace(/\/$/, "")}${path || "/"}`] }),
  });
  await router.load();
  return renderToString(<RouterProvider router={router} />);
}
