"use client";

import { ArrowLeft, Sparkles, Shield, Zap, Repeat } from "lucide-react";
import Link from "next/link";
import ToolCard from "@/components/converter/ToolCard";
import { tools } from "@/config/tools";
import { motion } from "framer-motion";

export default function ToolsPage() {
    return (
        <div className="flex flex-col gap-16 pb-32 pt-16">
            <section className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <Link
                        href="/"
                        className="group mb-12 inline-flex items-center gap-2 text-sm font-medium text-secondary-500 transition-colors hover:text-primary-600 dark:text-secondary-400 dark:hover:text-primary-400"
                    >
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                        Back to Home
                    </Link>

                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-600 dark:bg-primary-900/20">
                            <Sparkles className="h-4 w-4" />
                            <span>Full Suite of Tools</span>
                        </div>
                        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-foreground sm:text-7xl">
                            All Conversion Tools
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-secondary-600 dark:text-secondary-400 md:text-xl">
                            Explore our comprehensive collection of high-fidelity file conversion and management tools.
                            Secure, lightning-fast, and entirely private.
                        </p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {tools.map((tool, index) => (
                        <ToolCard key={tool.title} {...tool} index={index} />
                    ))}
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="relative overflow-hidden bg-secondary-50/30 py-32 dark:bg-secondary-900/10">
                <div className="absolute top-0 left-0 h-full w-full opacity-5 blur-[120px]">
                    <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary-500" />
                    <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary-700" />
                </div>
                
                <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16 text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            The FileMorph Advantage
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
                        <motion.div whileHover={{ y: -5 }} className="glass-card rounded-3xl p-10 text-center transition-all">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                                <Shield className="h-7 w-7" />
                            </div>
                            <h3 className="mb-4 text-xl font-bold text-foreground">Secure Processing</h3>
                            <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                                Enterprise-grade encryption ensuring your data stays private and is auto-deleted.
                            </p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="glass-card rounded-3xl p-10 text-center transition-all">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                                <Zap className="h-7 w-7" />
                            </div>
                            <h3 className="mb-4 text-xl font-bold text-foreground">High Speed</h3>
                            <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                                Our cloud-native architecture ensures lightning-fast conversions for files of any size.
                            </p>
                        </motion.div>
                        <motion.div whileHover={{ y: -5 }} className="glass-card rounded-3xl p-10 text-center transition-all">
                            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                                <Repeat className="h-7 w-7" />
                            </div>
                            <h3 className="mb-4 text-xl font-bold text-foreground">Format Fidelity</h3>
                            <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                                Maintain perfect layout, fonts, and images with our advanced conversion engines.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
