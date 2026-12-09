import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madhav Kumar — Software Engineering Portfolio",
  description: "Madhav Kumar — Computer Science and Data Science undergraduate. Full-stack software, backend systems, search and applied AI projects.",
  metadataBase: new URL("https://madhav-portfolio-zxck.vercel.app"),
  openGraph: {
    title: "Madhav Kumar — Software Engineering Portfolio",
    description: "Software engineering, full-stack development, backend systems and applied AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('madhav-theme')==='ink'?'ink':'paper'}catch(e){document.documentElement.dataset.theme='paper'}",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
