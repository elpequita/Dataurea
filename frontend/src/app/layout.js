import Script from "next/script";
import "./globals.css";

const SITE_URL = "https://www.dataurea.com";
const TITLE =
  "Dataúrea | Consultoría de Business Intelligence y Análisis de Datos en Puerto Rico";
const DESCRIPTION =
  "Dataúrea convierte datos complejos en decisiones claras: dashboards en Power BI, automatización de reportes y consultoría de datos para negocios en Puerto Rico. Servicio bilingüe (ES/EN).";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "es_PR",
    alternateLocale: ["en_US"],
    url: SITE_URL + "/",
    siteName: "Dataúrea",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: SITE_URL + "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Dataúrea — Business Intelligence & Análisis de Datos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SITE_URL + "/social-card.png"],
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/web-app-manifest-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/web-app-manifest-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2d2e82",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Dataúrea",
  url: SITE_URL + "/",
  logo: SITE_URL + "/web-app-manifest-512x512.png",
  image: SITE_URL + "/social-card.png",
  description:
    "Consultoría de Business Intelligence y análisis de datos en Puerto Rico: dashboards en Power BI, automatización de reportes y estrategia de datos. Servicio bilingüe.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "San Juan",
    addressRegion: "PR",
    addressCountry: "US",
  },
  telephone: "+1-787-403-1552",
  email: "carlos.perez@dataurea.com",
  availableLanguage: ["es", "en"],
  areaServed: ["Puerto Rico", "US"],
  knowsAbout: [
    "Business Intelligence",
    "Power BI",
    "Data Analytics",
    "Dashboards",
  ],
  sameAs: ["https://www.linkedin.com/company/dataurea"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-M6TSQJQTJY"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-M6TSQJQTJY');
          `}
        </Script>

        {/* PostHog (Do-Not-Track respected).
            If you add a cookie banner, call posthog.init() only after consent. */}
        <Script id="posthog-init" strategy="afterInteractive">
          {`
            (function(){
              try {
                if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
                (function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&((t=t[o[0]]),e=o[1]),(t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))})}
                (p=t.createElement("script")).type="text/javascript",
                p.crossOrigin="anonymous",p.async=!0,
                p.src=(s.api_host.replace(".i.posthog.com","-assets.i.posthog.com"))+"/static/array.js",
                (r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);
                var u=e;void 0!==a?(u=e[a]=[]):a="posthog",u.people=u.people||[],
                u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},
                u.people.toString=function(){return u.toString(1)+".people (stub)"};o="init capture identify group reset on onFeatureFlags".split(" ");
                for(n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])})(document,window.posthog||[]);
                posthog.init("phc_yJW1VjHGGwmCbbrtczfqqNxgBDbhlhOWcdzcIJEOTFE",{
                  api_host:"https://us.i.posthog.com",
                  person_profiles:"identified_only"
                });
              } catch(e) {}
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
