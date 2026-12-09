import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Uttam Vishwakarma — Full-Stack Developer",
  description:
    "Portfolio of Uttam Vishwakarma, a BSc IT student and MERN stack developer from Mumbai building clean, reliable web applications.",
  keywords: [
    "Uttam Vishwakarma",
    "MERN Stack Developer",
    "Full-Stack Developer",
    "React Developer",
    "Node.js",
    "MongoDB",
    "Mumbai",
  ],
  authors: [
    {
      name: "Uttam Vishwakarma",
      url: "https://github.com/UttamVishwakarma096",
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Uttam Vishwakarma — Full-Stack Developer",
    description:
      "BSc IT student and MERN stack developer from Mumbai building clean, reliable web applications.",
    siteName: "Uttam Vishwakarma",
  },
  twitter: {
    card: "summary",
    title: "Uttam Vishwakarma — Full-Stack Developer",
    description:
      "BSc IT student and MERN stack developer from Mumbai building clean, reliable web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0ea" },
    { media: "(prefers-color-scheme: dark)", color: "#121917" },
  ],
};

const themeInitScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${dmMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
