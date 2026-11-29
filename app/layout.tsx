import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Body font — variable font, no weight declaration needed
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Heading font — variable font, no weight declaration needed
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dinesh Padhi | Software Developer | Full Stack Developer",
  description:
    "Portfolio of Dinesh Padhi, a Software Developer experienced in building scalable web applications using React.js, Next.js, TypeScript, and Node.js. Featured projects include the Multi-Tenant HRMS Platform and Revenue Intelligence Platform.",
  keywords: [
    "Dinesh Padhi",
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Dinesh Padhi", url: "https://github.com/Dinesh-171" }],
  creator: "Dinesh Padhi",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Dinesh Padhi | Software Developer | Full Stack Developer",
    description:
      "Portfolio of Dinesh Padhi, a Software Developer experienced in building scalable web applications using React.js, Next.js, TypeScript, and Node.js. Featured projects include the Multi-Tenant HRMS Platform and Revenue Intelligence Platform.",
    type: "website",
    siteName: "Dinesh Padhi Portfolio",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Dinesh Padhi | Software Developer | Full Stack Developer",
    description:
      "Portfolio of Dinesh Padhi, a Software Developer experienced in building scalable web applications using React.js, Next.js, TypeScript, and Node.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
