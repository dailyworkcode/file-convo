"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Check, 
  Shield, 
  Zap, 
  ArrowLeft, 
  CreditCard, 
  QrCode, 
  Lock, 
  ChevronRight,
  AlertCircle
} from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { motion, AnimatePresence } from "framer-motion";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const supabase = createClient();
  const planId = searchParams.get("plan");

  const [plan, setPlan] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "qr">("card");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    async function fetchData() {
      if (!planId) {
        router.push("/pricing");
        return;
      }

      // Fetch Plan
      const { data: planData } = await supabase
        .from("subscription_plans")
        .select("*")
        .eq("id", planId)
        .single();

      // Fetch Settings for QR Code
      const { data: settingsData } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", 1)
        .single();

      setPlan(planData);
      setSettings(settingsData);
      setIsLoading(false);
    }
    fetchData();
  }, [planId, supabase, router]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      router.push("/checkout/success");
    }, 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-secondary-600 animate-pulse">Initializing secure checkout...</p>
        </div>
      </div>
    );
  }

  if (!plan) return null;

  const features = Array.isArray(plan.features) ? plan.features : [];
  const pricingQR = settings?.social_links?.paymentQR;
  const upiId = settings?.social_links?.upiId;

  return (
    <div className="min-h-screen bg-secondary-50/50 dark:bg-zinc-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <Link 
            href="/pricing" 
            className="group flex items-center gap-2 text-secondary-600 hover:text-primary-600 transition-colors"
          >
            <div className="p-2 rounded-full bg-white dark:bg-zinc-900 shadow-sm group-hover:bg-primary-50 transition-colors">
              <ArrowLeft className="h-4 w-4" />
            </div>
            <span className="font-medium">Back to Pricing</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-secondary-400">
            <Shield className="h-4 w-4 text-emerald-500" />
            Secure Checkout
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Payment Section */}
          <div className="lg:col-span-7 space-y-8">
            <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Lock className="h-12 w-12" />
               </div>

               <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                 Payment Method
               </h2>

               {/* Payment Tabs */}
               <div className="flex gap-4 mb-8 p-1 bg-secondary-100 dark:bg-zinc-800 rounded-2xl">
                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl transition-all font-medium ${
                      paymentMethod === "card" 
                        ? "bg-white dark:bg-zinc-700 shadow-md text-primary-600" 
                        : "text-secondary-500 hover:text-secondary-700"
                    }`}
                  >
                    <CreditCard className="h-5 w-5" />
                    Credit Card
                  </button>
                  <button
                    onClick={() => setPaymentMethod("qr")}
                    className={`flex-1 flex items-center justify-center gap-3 py-3 rounded-xl transition-all font-medium ${
                      paymentMethod === "qr" 
                        ? "bg-white dark:bg-zinc-700 shadow-md text-primary-600" 
                        : "text-secondary-500 hover:text-secondary-700"
                    }`}
                  >
                    <QrCode className="h-5 w-5" />
                    Scan to Pay
                  </button>
               </div>

               <AnimatePresence mode="wait">
                 {paymentMethod === "card" ? (
                   <motion.form 
                      key="card-form"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      onSubmit={handlePayment} 
                      className="space-y-6"
                   >
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Name on Card</label>
                        <input type="text" placeholder="John Doe" className="w-full bg-white dark:bg-zinc-800/50 border border-secondary-200 dark:border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 transition-all" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Card Number</label>
                        <div className="relative">
                          <input type="text" placeholder="**** **** **** ****" className="w-full bg-white dark:bg-zinc-800/50 border border-secondary-200 dark:border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 transition-all font-mono" required />
                          <CreditCard className="absolute right-4 top-3.5 h-5 w-5 text-secondary-400 pointer-events-none" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Expiry (MM/YY)</label>
                          <input type="text" placeholder="MM/YY" className="w-full bg-white dark:bg-zinc-800/50 border border-secondary-200 dark:border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 transition-all" required />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">CVC</label>
                          <input type="text" placeholder="123" className="w-full bg-white dark:bg-zinc-800/50 border border-secondary-200 dark:border-zinc-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 transition-all" required />
                        </div>
                      </div>
                      <button 
                        type="submit" 
                        disabled={isProcessing}
                        className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                      >
                        {isProcessing ? "Processing..." : <><Zap className="h-5 w-5" /> Activate {plan.name} Now</>}
                      </button>
                   </motion.form>
                 ) : (
                   <motion.div 
                      key="qr-section"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-col items-center gap-6"
                   >
                     {pricingQR ? (
                       <div className="p-4 bg-white rounded-3xl shadow-inner border border-secondary-100 flex items-center justify-center max-w-[280px]">
                         <img src={pricingQR} alt="Payment QR" className="w-full h-auto rounded-xl" />
                       </div>
                     ) : (
                       <div className="h-64 w-64 bg-secondary-100 dark:bg-zinc-800 rounded-3xl flex flex-col items-center justify-center text-secondary-400 gap-3 border-2 border-dashed border-secondary-200 dark:border-zinc-700">
                          <QrCode className="h-12 w-12" />
                          <span className="text-sm">QR Code not uploaded</span>
                       </div>
                     )}
                     
                     <div className="text-center space-y-2">
                       <p className="font-bold text-lg">Scan with any UPI App</p>
                       {upiId && (
                         <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full text-sm font-medium border border-primary-100 dark:border-primary-900/50">
                           {upiId}
                         </div>
                       )}
                       <p className="text-sm text-secondary-500">Fast, secure, and instant activation</p>
                     </div>

                     <div className="p-4 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-2xl flex gap-3 text-sm text-amber-700 dark:text-amber-300">
                       <AlertCircle className="h-5 w-5 flex-shrink-0" />
                       <p>After successful payment, your account will be upgraded automatically within 5-10 minutes.</p>
                     </div>

                     <button 
                        onClick={handlePayment}
                        className="w-full bg-secondary-900 dark:bg-white dark:text-secondary-900 text-white font-bold py-4 rounded-xl transition-all hover:opacity-90 active:scale-[0.98]"
                     >
                       I've Completed Payment
                     </button>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-8 py-4 opacity-50grayscale">
               <img src="/icons/visa.svg" className="h-6" alt="Visa" />
               <img src="/icons/mastercard.svg" className="h-8" alt="Mastercard" />
               <img src="/icons/stripe.svg" className="h-6" alt="Stripe" />
            </div>
          </div>

          {/* Right Column: Summary Section */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8 sticky top-12 border border-white dark:border-zinc-800 shadow-lg">
               <h3 className="text-xl font-bold mb-6">Order Summary</h3>
               
               <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary-50 dark:bg-zinc-800/50 mb-8">
                  {plan.image_url ? (
                    <img src={plan.image_url} alt={plan.name} className="h-12 w-12 object-contain" />
                  ) : (
                    <div className="h-12 w-12 rounded-xl bg-primary-600 flex items-center justify-center text-white">
                      <Zap className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <p className="font-bold">{plan.name}</p>
                    <p className="text-xs text-secondary-500">{plan.interval} Subscription</p>
                  </div>
                  <div className="ml-auto">
                    <span className="font-bold text-lg">${plan.price}</span>
                  </div>
               </div>

               <div className="space-y-4 mb-8">
                 <p className="text-sm font-medium text-secondary-500 uppercase tracking-widest">Included with your plan:</p>
                 <ul className="space-y-3">
                   {features.map((feature: string, i: number) => (
                     <li key={i} className="flex items-center gap-3 text-sm">
                       <div className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                         <Check className="h-3 w-3" />
                       </div>
                       {feature}
                     </li>
                   ))}
                 </ul>
               </div>

               <div className="border-t border-secondary-200 dark:border-zinc-700 pt-6 space-y-4">
                  <div className="flex justify-between text-secondary-600 dark:text-zinc-400">
                    <span>Subtotal</span>
                    <span>${plan.price}</span>
                  </div>
                  <div className="flex justify-between text-secondary-600 dark:text-zinc-400">
                    <span>Tax</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between text-xl font-extrabold items-center pt-2">
                    <span>Total</span>
                    <span className="text-primary-600 dark:text-primary-400">${plan.price}</span>
                  </div>
               </div>

               <div className="mt-8 p-4 rounded-2xl border border-dashed border-secondary-200 dark:border-zinc-700 text-center">
                 <p className="text-xs text-secondary-500">
                   By completing your purchase, you agree to our <Link href="/terms" className="underline">Terms of Service</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
