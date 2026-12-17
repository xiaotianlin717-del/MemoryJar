import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MemoryJar · 把日子收藏起来",
  description: "给未来的自己，留下一罐美好。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
