"use client";

import Link from "next/link";
import { CheckCircle2, LayoutDashboard, ArrowRight, PartyPopper } from "lucide-react";
import { motion } from "framer-motion";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="relative inline-block"
        >
          <div className="h-24 w-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute -top-4 -right-4"
          >
            <PartyPopper className="h-12 w-12 text-amber-500 rotate-12" />
          </motion.div>
        </motion.div>

        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl font-extrabold tracking-tight"
          >
            Payment Successful!
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl text-secondary-600 dark:text-secondary-400"
          >
            Your account has been upgraded. You now have full access to high-fidelity conversions and premium tools.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col gap-4"
        >
          <Link
            href="/tools"
            className="flex items-center justify-center gap-2 w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Converting
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full bg-secondary-100 hover:bg-secondary-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-secondary-900 dark:text-white font-semibold py-4 rounded-2xl transition-all"
          >
            <LayoutDashboard className="h-5 w-5" />
            Go to Home
          </Link>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-sm text-secondary-400"
        >
          A confirmation email has been sent to your registered address.
        </motion.p>
      </div>
    </div>
  );
}
