import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { site, hours, links } from "@/data/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // Versão de demonstração (NEXT_PUBLIC_DEMO=1) não deve ser indexada.
  robots: process.env.NEXT_PUBLIC_DEMO === "1" ? { index: false, follow: false } : undefined,
  title: "Bistrô Ipê da Mata · Restaurante e eventos em Antares, Maceió",
  description:
    "Massas, frutos do mar e carnes nobres à la carte, em um espaço amplo e reservado em Antares, Maceió. Reservas pelo WhatsApp e eventos: casamentos, batizados, noivados e confraternizações.",
  openGraph: {
    title: "Bistrô Ipê da Mata",
    description: `${site.motto} ${site.subMotto}`,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#14190f",
  width: "device-width",
  initialScale: 1,
};

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description: site.description,
  servesCuisine: ["Massas", "Frutos do mar", "Grelhados"],
  url: links.goomer,
  sameAs: [links.instagram, links.linktree],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "BR",
  },
  openingHoursSpecification: hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => dayNames[d]),
    opens: h.open,
    closes: h.close === "24:00" ? "23:59" : h.close,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
