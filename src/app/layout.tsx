import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BitDiff01 | Enterprise Digital Solutions: ERP, SaaS, Mobile Apps & AI Automation",
  description:
    "BitDiff01 is an enterprise digital solutions agency engineering custom ERP systems, multi-tenant SaaS platforms, full-stack mobile apps, autonomous AI automation, and AI-integrated software.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/favicon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "BitDiff01 | Enterprise Digital Solutions: ERP, SaaS, Mobile Apps & AI Automation",
    description:
      "BitDiff01 is an enterprise digital solutions agency engineering custom ERP systems, multi-tenant SaaS platforms, full-stack mobile apps, autonomous AI automation, and custom software.",
    images: [
      "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69f1b3e8febe6bb505e37c9a_Home%20page%20(OG%20image).png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      data-wf-domain="www.bitdiff01.agency"
      data-wf-page="67877f7dac7dbde6acddc32a"
      data-wf-site="6655d16113e6966ef4eb1041"
      className="w-mod-js w-mod-ix w-mod-ix3 h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="font"
          href="https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6762653101916a00791a9b63_Guminert-ExtraBold.woff2"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        />
      </head>
      <body className="min-h-full bg-white text-[#1b1b1b] antialiased">
        {children}
      </body>
    </html>
  );
}
