"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";

interface ConversionProgressProps {
    status: "idle" | "uploading" | "converting" | "completed" | "error";
    error?: string | null;
}

export default function ConversionProgress({ status, error }: ConversionProgressProps) {
    if (status === "idle") return null;

    const steps = [
        { id: "uploading", label: "Uploading file...", active: status === "uploading" },
        { id: "converting", label: "Converting to target format...", active: status === "converting" },
        { id: "completed", label: "Ready to download!", active: status === "completed" },
    ];

    return (
        <div className="w-full space-y-6">
            <div className="relative">
                {/* Progress Bar Background */}
                <div className="h-2 w-full rounded-full bg-secondary-100 dark:bg-secondary-800" />

                {/* Progress Bar Fill */}
                <motion.div
                    className="absolute top-0 left-0 h-2 rounded-full bg-primary-600"
                    initial={{ width: "0%" }}
                    animate={{
                        width:
                            status === "uploading" ? "33%" :
                                status === "converting" ? "66%" :
                                    status === "completed" ? "100%" : "0%"
                    }}
                    transition={{ duration: 0.5 }}
                />
            </div>

            <div className="space-y-4">
                {steps.map((step) => (
                    <div
                        key={step.id}
                        className={`flex items-center gap-3 transition-opacity ${step.active ? "opacity-100" : "opacity-40"
                            }`}
                    >
                        {status === "completed" && step.id !== "completed" ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                        ) : step.active ? (
                            <Loader2 className="h-5 w-5 animate-spin text-primary-600" />
                        ) : (
                            <div className="h-5 w-5 rounded-full border-2 border-secondary-200 dark:border-secondary-800" />
                        )}
                        <span className={`font-medium ${step.active ? "text-secondary-900 dark:text-white" : "text-secondary-500"}`}>
                            {step.label}
                        </span>
                    </div>
                ))}
            </div>

            {status === "error" && (
                <div className="rounded-2xl bg-red-50 p-4 text-center font-medium text-red-600 dark:bg-red-900/20 dark:text-red-400">
                    {error || "An error occurred during conversion."}
                </div>
            )}
        </div>
    );
}
