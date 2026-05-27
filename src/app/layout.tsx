import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Smartsourcing USA - Connection-Based Remote Teams",
  description: "Connection-Based Remote Teams, Not Transactional Outsourcing. Build long-term, transcontinental connections with teams in the Philippines and Mexico.",
  icons: {
    icon: "/smartsourcing_favi.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        {/* Ruttle feedback tool */}
        <div
          dangerouslySetInnerHTML={{
            __html: '<ruttl-poetry id="mycScqNaf1ZIO3Fogq7V"></ruttl-poetry>',
          }}
        />
        {/* <script src="https://web.ruttl.com/poetry.js"></script> */}
      </body>
    </html>
  );
}
