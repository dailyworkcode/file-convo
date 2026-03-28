"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Shield, Repeat } from "lucide-react";
import Hero from "@/components/layout/Hero";
import ToolCard from "@/components/converter/ToolCard";
import { tools } from "@/config/tools";
import { motion } from "framer-motion";

const featuredTools = tools.slice(0, 6);

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-24">
      <Hero />

      <section id="tools" className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-sm font-medium text-primary-600 dark:bg-primary-900/20">
            <Sparkles className="h-4 w-4" />
            <span>Over 20+ Free Tools</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Our Premium Tools
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-secondary-600 dark:text-secondary-400">
            Select a specialized tool below to get started with your high-fidelity file conversion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTools.map((tool, index) => (
            <ToolCard key={tool.title} {...tool} index={index} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary-700 hover:shadow-lg dark:bg-primary-500 dark:hover:bg-primary-600"
          >
            View All Tools
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="relative overflow-hidden bg-secondary-50/50 py-32 dark:bg-secondary-900/20">
        <div className="absolute top-0 left-0 h-full w-full opacity-10 blur-[100px]">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-primary-500" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-emerald-700" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why use FileMorph?
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-10 transition-all hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Privacy First</h3>
              <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                Your files are processed securely and automatically deleted after conversion. We never store your data or sell it to third parties.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-10 transition-all hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Cloud Optimized</h3>
              <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                High-speed servers handle all the heavy lifting, ensuring fast conversions regardless of your device's processing power.
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-10 transition-all hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                <Repeat className="h-6 w-6" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Format Fidelity</h3>
              <p className="text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                Our advanced conversion algorithms ensure that formatting, images, and text remains pixel-perfect across all file types.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
