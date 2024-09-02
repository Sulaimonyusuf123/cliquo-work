import type { Metadata } from "next";
import { Inter, Calistoga } from "next/font/google";
import "./globals.css";
import { twMerge } from "tailwind-merge";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const calistoga = Calistoga({ weight: "400", subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Cliquo HQ - Connecting Brands with Influencers",
  description: "Discover and collaborate with the perfect influencers for your brand. Cliquo HQ connects brands with like-minded micro-influencers who promote your products and services to their engaged followers. Join our community of top brands and influencers today.",
  openGraph: {
    title: "Cliquo HQ - Connecting Brands with Influencers",
    description: "Discover and collaborate with the perfect influencers for your brand. Cliquo HQ connects brands with like-minded micro-influencers who promote your products and services to their engaged followers. Join our community of top brands and influencers today.",
    url: "https://cliquohq.com",
    siteName: "Cliquo HQ",
    images: [
      {
        url: "https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/z9dvkpc9nqpj32kqizp1",
        width: 1200,
        height: 630,
        alt: "Cliquo HQ - Connecting Brands with Influencers",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cliquo HQ - Connecting Brands with Influencers",
    description: "Discover and collaborate with the perfect influencers for your brand. Cliquo HQ connects brands with like-minded micro-influencers who promote your products and services to their engaged followers. Join our community of top brands and influencers today.",
    images: "https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/z9dvkpc9nqpj32kqizp1",
    site: "@CliquoHQ", 
  },
  robots: {
    index: true,
    follow: true,
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="author" content="Cliquo HQ" />
        <meta name="keywords" content="influencers, brand partnerships, micro-influencers, social media marketing, influencer marketing" />
        <link rel="canonical" href="https://cliquohq.com" />
        <link rel="icon" href="https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/sbf5aewwosszetgj0tmu" type="image/x-icon" />
        <link rel="shortcut icon" href="https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/sbf5aewwosszetgj0tmu" type="image/x-icon" />
        <meta name="robots" content="index, follow" />
        <meta httpEquiv="Content-Language" content="en" />
        <meta name="theme-color" content="#000131" />
        {/* Open Graph / Facebook */}
        <meta property="og:title" content="Cliquo HQ - Connecting Brands with Influencers" />
        <meta property="og:description" content="Discover and collaborate with the perfect influencers for your brand. Cliquo HQ connects brands with like-minded micro-influencers who promote your products and services to their engaged followers. Join our community of top brands and influencers today." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cliquohq.com" />
        <meta property="og:image" content="https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/z9dvkpc9nqpj32kqizp1" />
        <meta property="og:site_name" content="Cliquo HQ" />
        <meta property="og:locale" content="en_US" />
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cliquo HQ - Connecting Brands with Influencers" />
        <meta name="twitter:description" content="Discover and collaborate with the perfect influencers for your brand. Cliquo HQ connects brands with like-minded micro-influencers who promote your products and services to their engaged followers. Join our community of top brands and influencers today." />
        <meta name="twitter:image" content="https://res.cloudinary.com/dvmwgtjc3/image/upload/f_auto,q_auto/z9dvkpc9nqpj32kqizp1" />
        <meta name="twitter:site" content="@CliquoHQ" />
      </head>
      <body className={twMerge(inter.variable, calistoga.variable, "bg-primary text-white antialiased font-sans")}>
        {children}
      </body>
    </html>
  );
}
