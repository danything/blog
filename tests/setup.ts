import type { BrowserContext, TestInfo } from "@playwright/test";

// アクセシビリティの検査(a11y.spec.ts)で見るページ。実際の記事でビルドしたサイトを調べる
// (記事の中身によるコントラスト不足なども見つけたいので、本物の記事を使う)
export const a11yPages: string[] = [
  "/",
  "/2/",
  "/archive/",
  "/about/",
  "/404.html",
  "/en/",
  "/en/archive/",
  "/en/about/",
  "/en/404/",
  "/posts/slack-search-read/",
  "/posts/rdsecsdump/",
  "/posts/svelte-bun-sqlite/",
  "/posts/truck/",
  "/posts/renewal/",
  "/posts/oss-transfer/",
  // 英語版の記事
  "/en/posts/slack-search-read/",
  "/en/posts/truck/",
];

export async function setupContext(
  context: BrowserContext,
  info: TestInfo,
): Promise<void> {
  // テーマは localStorage で決まるので、プロジェクトに合わせて固定する
  const theme = info.project.name.includes("dark") ? "dark" : "light";
  await context.addInitScript((t) => localStorage.setItem("theme", t), theme);
  // 外部(コメント欄・アクセス解析など)の揺れを避ける
  await context.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (r) =>
    r.abort(),
  );
}
