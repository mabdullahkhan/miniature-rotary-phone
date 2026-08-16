import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "NextGen Research Lab — Research. Engineer. Innovate. Impact.", template: "%s — NextGen Research Lab" },
  description: "A research-driven technology venture transforming emerging research and engineering innovation into practical technologies, products, and ventures.",
  keywords: ["NextGen Research Lab", "research and innovation", "deep tech", "research-to-market", "technology R&D", "Bangladesh technology"],
  openGraph: { title: "NextGen Research Lab", description: "Research. Engineer. Innovate. Impact.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
}
