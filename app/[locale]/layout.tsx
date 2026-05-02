import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: true,
});

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isIt = locale === "it";

  return {
    metadataBase: new URL("https://trecaffe.it"),
    title: {
      default: "Trecaffè — Via dei Due Macelli, Roma",
      template: "%s | Trecaffè Roma",
    },
    description: isIt
      ? "Caffè artigianale nel cuore di Roma, a pochi passi dalla Scalinata di Spagna e dalla Fontana di Trevi. Espresso, pasticceria, panini. Via dei Due Macelli, 107."
      : "Artisan coffee shop in the heart of Rome, steps from the Spanish Steps and Trevi Fountain. Espresso, pastries, sandwiches. Via dei Due Macelli, 107.",
    keywords: isIt
      ? ["caffè Roma", "caffè artigianale", "Scalinata di Spagna", "Fontana di Trevi", "colazione Roma", "espresso Roma"]
      : ["coffee Rome", "artisan coffee", "Spanish Steps", "Trevi Fountain", "breakfast Rome", "espresso Rome"],
    authors: [{ name: "Trecaffè" }],
    openGraph: {
      type: "website",
      locale: locale === "it" ? "it_IT" : "en_US",
      url: `https://trecaffe.it/${locale === "it" ? "" : locale}`,
      siteName: "Trecaffè",
      title: "Trecaffè — Caffè artigianale, Roma",
      description: isIt
        ? "A due passi dalla Fontana di Trevi. Espresso, pasticceria, panini artigianali."
        : "Steps from the Trevi Fountain. Espresso, pastries, artisan sandwiches.",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "Trecaffè — Artisan coffee in Rome",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Trecaffè — Caffè artigianale, Roma",
      description: isIt
        ? "A due passi dalla Fontana di Trevi."
        : "Steps from the Trevi Fountain.",
      images: ["/og-image.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
    alternates: {
      canonical: `https://trecaffe.it`,
      languages: {
        it: "https://trecaffe.it/it",
        en: "https://trecaffe.it/en",
      },
    },
  };
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Trecaffè",
  url: "https://trecaffe.it",
  telephone: "+39066790741",
  priceRange: "€€",
  servesCuisine: ["Italian", "Coffee", "Pastry"],
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via dei Due Macelli, 107",
    addressLocality: "Roma",
    postalCode: "00187",
    addressCountry: "IT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.9054,
    longitude: 12.4824,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "07:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "5616",
    bestRating: "5",
  },
  hasMap: "https://maps.google.com/maps?q=Trecaffe+Via+dei+Due+Macelli+107+Roma",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "it" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
