import type { Metadata } from "next";
import { Geist, Open_Sans, Roboto_Flex } from "next/font/google";
import type { ReactNode } from "react";
import { homeHeroBootstrap } from "../components/homeHeroEntrance";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const robotoFlex = Roboto_Flex({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-flex",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Anastasia Kuzmina — Product & Visual Designer",
  description: "Portfolio of Anastasia Kuzmina, a product and visual designer working on responsive digital products, UX/UI design, and reusable UI systems.",
};

export default function RootLayout({
  children,
  about,
}: {
  children: ReactNode;
  about: ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${robotoFlex.variable} ${openSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: homeHeroBootstrap }} />
      </head>
      <body
        suppressHydrationWarning
        className="bg-background font-body text-body text-foreground"
      >
        {children}
        {about}
      </body>
    </html>
  );
}
