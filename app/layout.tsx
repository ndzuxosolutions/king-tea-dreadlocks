import type { Metadata } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "King Tea Dreadlocks | Professional Dreadlock Styling Johannesburg",
  description: "Expert dreadlock styling and maintenance in Johannesburg. 10+ years experience. Wash, Twist, Crotchet, Dye, Invisible Locks, Micro Locks. Book now at 074 790 3768!",
  keywords: "dreadlocks Johannesburg, loc specialist, dreadlock styling, King Tea Dreadlocks, loc maintenance, crotchet locs, micro locks",
  openGraph: {
    title: "King Tea Dreadlocks | Professional Dreadlock Styling Johannesburg",
    description: "Expert dreadlock styling and maintenance in Johannesburg. 10+ years experience. Serving all areas from Soweto to Sandton.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${montserrat.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
