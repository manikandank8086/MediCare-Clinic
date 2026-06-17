import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollToTop from "@/components/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "MediCare Clinic & Diagnostics | Modern Healthcare & Medical Experts",
  description: "MediCare Clinic is a state-of-the-art diagnostic and clinical care center in New Delhi. Book appointments with our highly qualified doctors, pediatricians, dentists, and cardiologists online today.",
  keywords: "clinic, appointment booking, cardiology, dental care, pediatrics, general physician, healthcare center, medical lab",
  authors: [{ name: "MediCare Medical Team" }],
  openGraph: {
    title: "MediCare Clinic & Diagnostics | Modern Healthcare Solutions",
    description: "Book appointment, consult top specialists, and access specialized family medical diagnostics in New Delhi.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
        {/* Sticky Header Navigation */}
        <header>
          <Navbar />
        </header>

        {/* Dynamic Route Content */}
        <main className="flex-1 flex flex-col">
          {children}
        </main>

        {/* Global Floating Helpers */}
        <WhatsAppFloat />
        <ScrollToTop />

        {/* Global Site Footer */}
        <Footer />
      </body>
    </html>
  );
}
