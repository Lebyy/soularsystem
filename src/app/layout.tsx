import type { Metadata } from "next";
import { Archivo_Black, Space_Grotesk } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from 'react-hot-toast';
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-head",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'SoularSystem - AI Companion & Support',
  description: 'Your personal AI companion in the cosmic journey of life. Experience emotional support, guidance, and connection through advanced AI technology.',
  keywords: 'AI companion, emotional support, personal assistant, mental wellness, cosmic journey, SoularSystem',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className="h-full">
        <body
          className={`${archivoBlack.variable} ${spaceGrotesk.variable} font-sans antialiased bg-background text-foreground h-full`}
        >
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '2px solid hsl(var(--border))',
                borderRadius: '12px',
                fontWeight: '600',
                boxShadow: '0 4px 12px hsl(var(--border) / 0.15)',
              },
              success: {
                style: {
                  background: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                  border: '2px solid hsl(var(--border))',
                },
              },
              error: {
                style: {
                  background: 'hsl(var(--destructive))',
                  color: 'hsl(var(--destructive-foreground))',
                  border: '2px solid hsl(var(--border))',
                },
              },
            }}
          />
        </body>
      </html>
    </ClerkProvider>
  );
}
