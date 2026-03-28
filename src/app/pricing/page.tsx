import { Metadata } from "next";
import Link from "next/link";
import { Check, Zap, Shield, Sparkles } from "lucide-react";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Pricing | FileMorph",
  description: "Simple, transparent pricing for all your file conversion needs.",
};

const faqs = [
  {
    question: "Do I need to create an account to use the free tier?",
    answer: "No, you don't need any account to use the free tier. Just navigate to our tools and start converting your files right away.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We encrypt all your files during transit and processing. Once the conversion is complete, we automatically delete your files from our servers within 1 hour.",
  },
  {
    question: "Can I cancel my subscription at any time?",
    answer: "Yes, you can cancel your Pro or Enterprise subscription at any time from your account settings. You will retain access to the premium features until the end of your billing cycle.",
  },
];

export default async function PricingPage() {
  const supabase = await createClient();
  const { data: plans } = await supabase
    .from("subscription_plans")
    .select("*")
    .eq("status", "Active")
    .order("price", { ascending: true });

  const tiers = plans || [];

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-24 pb-16 lg:pt-32">
        <div className="absolute inset-0 z-0 bg-grid-pattern opacity-5 dark:opacity-10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl mb-6">
              Simple, transparent <span className="text-primary-600 dark:text-primary-500">pricing</span>
            </h1>
            <p className="text-xl text-secondary-600 dark:text-secondary-400">
              Choose the perfect plan for your needs. Whether you're an occasional user or a large enterprise, we have a plan for you.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-md mx-auto md:max-w-none lg:gap-8 xl:gap-12 justify-center">
            {tiers.length === 0 ? (
              <div className="col-span-full py-20 text-center text-secondary-500">
                No active plans currently available. Please check back later!
              </div>
            ) : null}

            {tiers.map((tier, index) => {
              const features = Array.isArray(tier.features) ? tier.features : [];
              // For demonstration, let's make the second card the most popular
              const isMostPopular = index === 1 && tiers.length > 2;
              
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col rounded-3xl p-8 ring-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                    isMostPopular
                      ? "bg-primary-600 text-white ring-primary-600 shadow-xl scale-105"
                      : "bg-white dark:bg-card ring-secondary-200 dark:ring-secondary-800 text-foreground shadow-md"
                  }`}
                >
                  {isMostPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
                        <Sparkles className="h-3.5 w-3.5" />
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="mb-6 flex items-center gap-4">
                    {tier.image_url && (
                        <div className="h-12 w-12 rounded-xl overflow-hidden bg-white/10 p-1 flex-shrink-0">
                            <img src={tier.image_url} alt={tier.name} className="w-full h-full object-contain" />
                        </div>
                    )}
                    <h3 className={`text-2xl font-bold ${isMostPopular ? "text-white" : ""}`}>
                      {tier.name}
                    </h3>
                  </div>

                  <div className="mb-8 flex items-baseline gap-2">
                    <span className={`text-5xl font-extrabold tracking-tight ${isMostPopular ? "text-white" : ""}`}>
                      ${tier.price}
                    </span>
                    <span className={`text-sm font-medium ${isMostPopular ? "text-primary-100" : "text-secondary-500 dark:text-secondary-400"}`}>
                      /{tier.interval}
                    </span>
                  </div>

                  <Link
                    href={`/checkout?plan=${tier.id}`}
                    className={`mt-auto mb-8 flex justify-center w-full rounded-2xl py-3.5 px-6 text-center text-sm font-semibold transition-all ${
                      isMostPopular
                        ? "bg-white text-primary-600 hover:bg-secondary-50 hover:shadow-md"
                        : "bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-900/30 dark:text-primary-400 dark:hover:bg-primary-900/50 ring-1 ring-inset ring-primary-600/20"
                    }`}
                  >
                    Select Plan
                  </Link>

                  <ul className="space-y-4 text-sm">
                    {features.map((feature: string) => (
                      <li key={feature} className="flex gap-x-3 items-center">
                        <Check className={`h-5 w-5 flex-none ${isMostPopular ? "text-white" : "text-primary-600 dark:text-primary-500"}`} aria-hidden="true" />
                        <span className={isMostPopular ? "text-white" : "text-secondary-600 dark:text-secondary-400"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-y border-secondary-200/50 dark:border-secondary-800/50 bg-secondary-50/50 dark:bg-secondary-900/20 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
             <div className="flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-500">
                  <Shield className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-foreground">Secure Processing</h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">256-bit SSL encryption</p>
             </div>
             <div className="flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-500">
                  <Zap className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-foreground">Lightning Fast</h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">Powered by cloud infrastructure</p>
             </div>
             <div className="flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-500">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-foreground">High Quality</h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">Preserves original formatting</p>
             </div>
             <div className="flex flex-col items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-500">
                  <Shield className="h-6 w-6" />
                </div>
                <h4 className="font-semibold text-foreground">Auto-Deletion</h4>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">Files deleted after 1 hour</p>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
              Have another question? Reach out to our support team.
            </p>
          </div>
          
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-2xl border border-secondary-200 dark:border-secondary-800 bg-white dark:bg-card p-8 shadow-sm transition-all hover:shadow-md">
                <h3 className="text-lg font-semibold text-foreground mb-3">{faq.question}</h3>
                <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
