import Link from "next/link";
import { FileCode2, Twitter, Github, Linkedin } from "lucide-react";
import { createClient } from "@/utils/supabase/server";

export default async function Footer() {
    const supabase = await createClient();
    
    // Fetch Pages
    const { data: pages } = await supabase
        .from("cms_pages")
        .select("title, slug")
        .eq("status", "Published");

    // Fetch Settings
    const { data: settings } = await supabase
        .from("site_settings")
        .select("site_name, social_links")
        .eq("id", 1)
        .single();

    const siteName = settings?.site_name || "FileMorph";
    const socialLinks = settings?.social_links as any || {};

    return (
        <footer className="relative overflow-hidden border-t border-border bg-background">
            {/* Subtle background glow */}
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary-500/5 blur-[120px]" />
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary-600/5 blur-[120px]" />
            
            <div className="container relative z-10 mx-auto px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-3 transition-transform hover:scale-[1.02] active:scale-[0.98]">
                            <div className="glow-blue flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/20">
                                <FileCode2 className="h-6 w-6" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-foreground">
                                {siteName}
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-sm text-secondary-600 dark:text-secondary-400">
                            The ultimate open-source file conversion platform. Fast, secure, and easy to use.
                        </p>
                        <div className="mt-8 flex gap-5">
                            {socialLinks.twitter && (
                                <Link href={socialLinks.twitter} className="text-secondary-400 transition-all hover:-translate-y-1 hover:text-primary-600">
                                    <Twitter className="h-5 w-5" />
                                </Link>
                            )}
                            {socialLinks.github && (
                                <Link href={socialLinks.github} className="text-secondary-400 transition-all hover:-translate-y-1 hover:text-primary-600">
                                    <Github className="h-5 w-5" />
                                </Link>
                            )}
                            {socialLinks.linkedin && (
                                <Link href={socialLinks.linkedin} className="text-secondary-400 transition-all hover:-translate-y-1 hover:text-primary-600">
                                    <Linkedin className="h-5 w-5" />
                                </Link>
                            )}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/" className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/pricing" className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Company</h3>
                        <ul className="mt-4 space-y-2">
                            {pages?.map((page) => (
                                <li key={page.slug}>
                                    <Link href={page.slug} className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400">
                                        {page.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-secondary-200 pt-8 dark:border-secondary-800">
                    <p className="text-center text-sm text-secondary-500">
                        &copy; {new Date().getFullYear()} FileMorph. All rights reserved. Built with Next.js and Tailwind CSS.
                    </p>
                </div>
            </div>
        </footer>
    );
}
