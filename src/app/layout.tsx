import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madhav Kumar — Software Engineering / Data Science",
  description: "Madhav Kumar builds software, explores how systems work, and turns complex problems into usable solutions.",
  metadataBase: new URL("https://madhav-portfolio-zxck.vercel.app"),
  openGraph: {
    title: "Madhav Kumar — Software Engineering / Data Science",
    description: "Software engineering, AI systems and thoughtful backend software.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
