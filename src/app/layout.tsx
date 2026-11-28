import type { Metadata } from "next";
import {
  Amiri,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  DM_Sans,
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import { site } from "@/config/site";
import { dictionaries, defaultLocale } from "@/i18n/translations";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingModal } from "@/components/BookingModal";
import { StickyCTA } from "@/components/StickyCTA";
import { UtilityBar } from "@/components/SchoolSections";
import { programs } from "@/lib/programs";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const editorial = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});
const arabicDisplay = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

/**
 * Some browser-security / ad-block extensions (e.g. Bitdefender TrafficLight)
 * inject attributes into every element before React hydrates, which produces
 * a spurious hydration warning. Strip only those third-party attributes.
 * This does not touch any app-owned attribute or state.
 */
const extensionCleanup = `
(function () {
  var injected = ['bis_skin_checked', 'bis_register'];
  function strip(el) {
    if (!el || el.nodeType !== 1) return;
    for (var i = 0; i < injected.length; i++) {
      if (el.hasAttribute && el.hasAttribute(injected[i])) el.removeAttribute(injected[i]);
    }
    if (!el.attributes) return;
    for (var j = el.attributes.length - 1; j >= 0; j--) {
      var name = el.attributes[j].name;
      if (name.indexOf('__processed_') === 0) el.removeAttribute(name);
    }
  }
  function stripTree(root) {
    strip(root);
    if (!root || !root.querySelectorAll) return;
    var nodes = root.querySelectorAll('*');
    for (var i = 0; i < nodes.length; i++) strip(nodes[i]);
  }
  // Runs in <head> before deferred React scripts — clean as the DOM is built.
  strip(document.documentElement);
  try {
    var observer = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var record = records[i];
        if (record.type === 'attributes') strip(record.target);
        else if (record.addedNodes) {
          for (var j = 0; j < record.addedNodes.length; j++) stripTree(record.addedNodes[j]);
        }
      }
    });
    // Restricting the filter keeps GSAP's per-frame style writes out of this callback.
    observer.observe(document.documentElement, {
      subtree: true, childList: true, attributes: true, attributeFilter: injected,
    });
  } catch (e) {}
  document.addEventListener('DOMContentLoaded', function () { stripTree(document.documentElement); }, { once: true });
  window.addEventListener('load', function () { stripTree(document.documentElement); }, { once: true });
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: dictionaries[defaultLocale].meta.title,
  description: dictionaries[defaultLocale].meta.description,
  applicationName: site.name,
  keywords: [
    "GPTARB", "centre de langues Casablanca", "allemand A1 B2", "Goethe",
    "IELTS", "TCF Canada", "préparation Bac Maroc", "cours de langues",
  ],
  alternates: {
    canonical: "/",
    languages: { fr: "/", ar: "/", en: "/", de: "/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: dictionaries[defaultLocale].meta.title,
    description: dictionaries[defaultLocale].meta.description,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${site.url}/#school`,
      name: site.name,
      legalName: site.legalName,
      description: site.description,
      url: site.url,
      telephone: site.contact.phoneDisplay,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.district,
        addressRegion: site.address.region,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", ...site.geo },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "21:00",
      },
    },
    ...programs.map((program) => ({
      "@type": "Course",
      "@id": `${site.url}/#${program.code}`,
      name: dictionaries[defaultLocale].courses[program.courseId].title,
      description: dictionaries[defaultLocale].courses[program.courseId].desc,
      provider: { "@id": `${site.url}/#school` },
      courseCode: program.code,
      offers: {
        "@type": "Offer",
        price: program.price,
        priceCurrency: "MAD",
        availability: "https://schema.org/InStock",
        url: site.url,
      },
    })),
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={defaultLocale}
      dir="ltr"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable} ${arabicDisplay.variable} ${editorial.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: extensionCleanup }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <LocaleProvider>
          <MotionProvider>
            <UtilityBar />
            <SiteHeader />
            <main className="pb-16 md:pb-0">{children}</main>
            <SiteFooter />
            <StickyCTA />
            <BookingModal />
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
