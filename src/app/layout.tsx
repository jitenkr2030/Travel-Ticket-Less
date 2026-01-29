import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import { NotificationProvider } from "@/components/notifications/NotificationSystem";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TravelTicketLess - Travel Without Tickets",
  description: "Discover destinations, book travel services, and manage trips completely ticket-less using QR codes and digital passes.",
  keywords: ["TravelTicketLess", "travel", "booking", "QR code", "digital travel", "ticket-less", "Next.js", "TypeScript"],
  authors: [{ name: "TravelTicketLess Team" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "TravelTicketLess - Travel Without Tickets",
    description: "Plan. Book. Travel — No Paper. No Hassle.",
    url: "https://travelticketless.com",
    siteName: "TravelTicketLess",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TravelTicketLess - Travel Without Tickets",
    description: "Plan. Book. Travel — No Paper. No Hassle.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <NotificationProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </NotificationProvider>
      </body>
    </html>
  );
}
