import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

interface ToolCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
    color: string;
    index?: number;
}

export default function ToolCard({ title, description, icon: Icon, href, color, index = 0 }: ToolCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
        >
            <Link
                href={href}
                className="glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-8 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10 active:scale-[0.98]"
            >
                {/* Background Glow */}
                <div className={cn(
                    "absolute -right-12 -top-12 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity group-hover:opacity-20",
                    color
                )} />

                <div
                    className={cn(
                        "glow-primary mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl text-white transition-all group-hover:scale-110 group-hover:rotate-3",
                        color
                    )}
                >
                    <Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-2xl font-bold tracking-tight text-foreground group-hover:text-primary-600 dark:group-hover:text-primary-400">
                    {title}
                </h3>
                <p className="flex-grow text-base leading-relaxed text-secondary-600 dark:text-secondary-400">
                    {description}
                </p>

                <div className="mt-8 flex items-center text-sm font-bold uppercase tracking-wider text-primary-600">
                    Start Conversion
                    <svg
                        className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                    </svg>
                </div>
            </Link>
        </motion.div>
    );
}
