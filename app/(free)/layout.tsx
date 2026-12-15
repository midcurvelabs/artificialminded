import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./free.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--am-display" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["500", "600"], variable: "--am-mono" });

// The free guides hub is public and indexed (Rik, 15 Dec 2026). Other magnet routes stay noindex.
export default function FreeLayout({ children }: { children: React.ReactNode }) {
  return <div className={`fr ${display.variable} ${mono.variable}`}>{children}</div>;
}
