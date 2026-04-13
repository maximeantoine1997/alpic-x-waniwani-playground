import type { Metadata } from "next";
import "./globals.css";
import { cookies } from "next/headers";
import { ThemeProvider } from "./theme-provider";

export const metadata: Metadata = {
  title: "Sommet Ski School | Chamonix, France",
  description:
    "Book ski lessons in the French Alps with certified instructors. Private and group lessons for all levels.",
};

const noFlashScript = `(function(){try{var c=document.cookie.match(/(?:^|;\\s*)theme=([^;]+)/);var dark=c?c[1]==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(dark)document.documentElement.classList.add('dark')}catch(e){}})()`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const theme = (cookieStore.get("theme")?.value ?? "light") as
    | "light"
    | "dark";

  return (
    <html
      lang="en"
      className={theme === "dark" ? "dark" : ""}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashScript }} />
      </head>
      <body>
        <ThemeProvider defaultTheme={theme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
