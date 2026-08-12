import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Francis JV — Full-stack Developer",
  description: "Portfolio of John Francis JV, a full-stack developer building polished websites, web applications, AI workflows, and mobile products.",
  keywords: ["John Francis JV", "full-stack developer", "web developer", "AI automation", "OpenAI", "RAG"],
  icons: { icon: "/my/myimage.jpeg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
