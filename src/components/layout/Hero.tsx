import { ArrowRight, Zap, Shield, Repeat } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -z-10 h-full w-full -translate-x-1/2 overflow-hidden opacity-50 blur-3xl">
                <div className="hero-gradient h-full w-full" />
            </div>

            <div className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-4xl"
                >
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary-200/50 bg-primary-50/50 px-4 py-1.5 text-sm font-semibold text-primary-700 backdrop-blur-sm dark:border-primary-800/50 dark:bg-primary-900/20 dark:text-primary-300"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-500"></span>
                        </span>
                        <span>Now with PWA Support & Cloud Sync</span>
                    </motion.div>
                    <h1 className="mb-8 bg-gradient-to-br from-secondary-950 via-secondary-800 to-secondary-950 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent dark:from-white dark:via-secondary-200 dark:to-white sm:text-7xl md:text-8xl">
                        Convert Files with <br />
                        <span className="text-primary-600 dark:text-primary-500">Pure Elegance</span>
                    </h1>
                    <p className="mx-auto mb-12 max-w-2xl text-lg leading-relaxed text-secondary-600 dark:text-secondary-400 md:text-2xl">
                        The premium suite for all your file conversion needs. Fast, secure, and entirely browser-based.
                        No installation, no hassle.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link
                            href="/#tools"
                            className="group inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-primary-500/20 transition-all hover:scale-105 hover:bg-primary-700 active:scale-95"
                        >
                            Start Converting
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 rounded-2xl border border-secondary-200 bg-card px-8 py-4 text-lg font-bold text-foreground backdrop-blur-sm transition-all hover:bg-secondary-50 dark:border-secondary-800 dark:hover:bg-secondary-800"
                        >
                            How it works
                        </Link>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="mt-20 grid grid-cols-1 gap-10 border-t border-border py-16 dark:border-secondary-800/50 sm:grid-cols-3"
                    >
                        <div className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1">
                            <div className="glow-primary flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 shadow-sm transition-colors group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/20">
                                <Zap className="h-6 w-6" />
                            </div>
                            <span className="font-bold tracking-tight text-foreground">Lightning Fast</span>
                        </div>
                        <div className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1">
                            <div className="glow-blue flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 shadow-sm transition-colors group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/20">
                                <Shield className="h-6 w-6" />
                            </div>
                            <span className="font-bold tracking-tight text-foreground">Secure Processing</span>
                        </div>
                        <div className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1">
                            <div className="glow-blue flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 shadow-sm transition-colors group-hover:bg-primary-600 group-hover:text-white dark:bg-primary-900/20">
                                <Repeat className="h-6 w-6" />
                            </div>
                            <span className="font-bold tracking-tight text-foreground">Multiple Formats</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
