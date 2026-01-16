import type React from "react"
import type { Metadata } from "next"
import { Poppins, Inter, Roboto, Open_Sans, Noto_Sans_Devanagari } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/contexts/AuthContext"
import { ToastProvider, Toaster } from "@/components/ui/simple-toast"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
})

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
})

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.uniqueinternet.online"),
  title: "Digital Printing Services in Aligarh | Custom Printing | Photo Lamination Services",
  description:
    "Get the best digital printing services in Aligarh, including custom printing, photo lamination, Document Scanning, banner printing, visiting cards, and commercial print solution in Aligarh at affordable prices.",
  generator: "Next.js",
  keywords: [
    "digital printing Aligarh",
    "custom printing in Aligarh",
    "photo lamination Aligarh",
    "document scanning in Aligarh",
    "banner printing Aligarh",
    "visiting card printing in Aligarh",
    "commercial printing solutions",
    "printing services in Aligarh",
    "photo printing in aligarh",
    "affordable printing services in Aligarh",
  ],
  authors: [{ name: "Unique Internet" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.uniqueinternet.online/",
  },
  openGraph: {
    type: "website",
    siteName: "Unique Internet",
    url: "https://www.uniqueinternet.online/",
    title: "Digital Printing Services in Aligarh | Custom Printing | Photo Lamination Services",
    description:
      "Get the best digital printing services in Aligarh, including custom printing, photo lamination, document scanning, banner printing, visiting cards, and commercial print solutions in Aligarh at affordable prices.",
    images: [
      {
        url: "https://www.uniqueinternet.online/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Unique Internet - Digital Printing Services in Aligarh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Printing Services in Aligarh | Custom Printing | Photo Lamination Services",
    description:
      "Get the best digital printing services in Aligarh, including custom printing, photo lamination, document scanning, banner printing, visiting cards, and commercial print solutions in Aligarh at affordable prices.",
    images: ["https://www.uniqueinternet.online/logo.jpg"],
  },
  verification: {
    google: "uHQbGoI1ok-FwSveUHvK0WiX2U463OGw7UmGPwk6Sls",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${roboto.variable} ${openSans.variable} ${notoSansDevanagari.variable}`}>
      <body
        className="font-inter antialiased min-h-screen"
        style={{ backgroundColor: "#FFEB3B", color: "#1A237E" }}
      >
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Unique Internet",
              url: "https://www.uniqueinternet.online",
              logo: "https://www.uniqueinternet.online/logo.jpg",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9045336253",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: "en",
              },
              sameAs: ["", "", ""],
            }),
          }}
        />
        <ToastProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  )
}
