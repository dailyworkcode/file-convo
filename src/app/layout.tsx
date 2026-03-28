import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import { createClient } from "@/utils/supabase/server";
import { ThemeProvider } from "@/components/theme-provider";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const supabase = await createClient();
  const { data: settings } = await supabase.from("site_settings").select("*").eq("id", 1).single();
  
  const siteName = settings?.site_name || "FileMorph";
  const title = settings?.meta_title_default || "FileMorph - Modern SaaS File Converter";
  const description = settings?.meta_description_default || "Convert PDF, Word, Images, and PowerPoint files with ease.";
  
  return {
    title: title,
    description: description,
    icons: {
        icon: settings?.site_favicon || "/favicon.ico",
        apple: settings?.site_favicon || "/favicon.ico",
    },
    openGraph: {
        title: title,
        description: description,
        images: settings?.og_image_default ? [{ url: settings.og_image_default }] : [],
    },
    manifest: "/manifest.json",
  };
}

export const viewport: Viewport = {
  themeColor: "#3b82f6",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: settings } = await supabase.from("site_settings").select("is_maintenance_mode, site_name, social_links").eq("id", 1).single();
  
  const headersList = await headers();
  const pathname = headersList.get("x-url") || "";
  
  const isMaintenance = settings?.is_maintenance_mode;
  const isAdminPath = pathname.startsWith("/admin");
  const socialLinks = settings?.social_links || {};
  const themeClass = socialLinks.theme || "theme-emerald";
  
  // Dynamic Branding Variables
  const fontMap: Record<string, string> = {
    "Inter": '"Inter", ui-sans-serif, system-ui, sans-serif',
    "Outfit": '"Outfit", ui-sans-serif, system-ui, sans-serif',
    "Roboto": '"Roboto", ui-sans-serif, system-ui, sans-serif'
  };

  const dynamicStyles = {
    "--font-custom": fontMap[socialLinks.font] || fontMap["Inter"],
    "--radius-multiplier": socialLinks.radius || "1",
    "--glass-opacity": `${socialLinks.glassOpacity || 40}%`,
    "--glass-blur": `${socialLinks.glassBlur || 12}px`,
  } as React.CSSProperties;
  
  // For now, let's just implement the metadata and branding. 
  // Maintenance mode can be a separate route if we want to redirect in middleware.

  return (
    <html lang="en" className={`scroll-smooth ${themeClass}`} style={dynamicStyles} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {isMaintenance && !isAdminPath ? (
              <div className="flex-grow flex items-center justify-center bg-background px-4">
                  <div className="text-center space-y-6 max-w-md">
                      <div className="bg-primary-100 dark:bg-primary-900/30 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-primary-600 mb-8">
                          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                      </div>
                      <h1 className="text-4xl font-bold tracking-tight text-foreground">Under Maintenance</h1>
                      <p className="text-secondary-600 dark:text-secondary-400">
                          {settings?.site_name || "FileMorph"} is currently undergoing scheduled maintenance. We'll be back shortly!
                      </p>
                  </div>
              </div>
          ) : (
            <>
              {!isAdminPath && <Navbar />}
              <main className={`flex-grow ${!isAdminPath ? "pb-20 md:pb-0" : ""}`}>{children}</main>
              {!isAdminPath && <Footer />}
              <BottomNav />
            </>
          )}
        </ThemeProvider>
      </body>
    </html>
  );
}
