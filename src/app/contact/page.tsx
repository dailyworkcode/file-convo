"use client";

import { useState } from "react";
import { Mail, MessageSquare, Send, CheckCircle2, AlertCircle, Phone, MapPin } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function ContactPage() {
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const { error: insertError } = await supabase.from("contact_messages").insert([
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          status: "New"
        }
      ]);

      if (insertError) throw insertError;

      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl mb-6">
                Get in <span className="text-primary-600">touch</span>
              </h1>
              <p className="text-xl text-secondary-600 dark:text-secondary-400 leading-relaxed">
                Have a question about FileMorph? We're here to help. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-2xl text-primary-600">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Email Us</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">support@filemorph.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-2xl text-emerald-600">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Call Us</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">+1 (555) 000-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 dark:bg-amber-900/30 p-3 rounded-2xl text-amber-600">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Our Office</h3>
                  <p className="text-secondary-600 dark:text-secondary-400">123 Conversion Way, Suite 100, Tech City</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-secondary-50 dark:bg-secondary-900/20 p-8 border border-secondary-200 dark:border-secondary-800">
                <h4 className="font-bold text-foreground mb-2">Technical Support</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">For API or enterprise enquiries, please include your organization name in the message.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] p-8 sm:p-12 shadow-2xl shadow-primary-500/5 border border-secondary-200 dark:border-secondary-800">
            {success ? (
              <div className="text-center py-12 space-y-6">
                <div className="bg-emerald-100 dark:bg-emerald-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Message Sent!</h2>
                <p className="text-secondary-600 dark:text-secondary-400 max-w-xs mx-auto">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setSuccess(false)}
                  className="text-primary-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 text-left">
                    <label className="text-sm font-semibold text-foreground px-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full rounded-2xl border border-secondary-200 dark:border-secondary-800 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all dark:text-white"
                    />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-sm font-semibold text-foreground px-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full rounded-2xl border border-secondary-200 dark:border-secondary-800 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-foreground px-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full rounded-2xl border border-secondary-200 dark:border-secondary-800 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all dark:text-white"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-foreground px-1">Message</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full rounded-2xl border border-secondary-200 dark:border-secondary-800 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all dark:text-white resize-none"
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 p-3 rounded-xl border border-red-200 dark:border-red-900/50">
                    <AlertCircle className="h-4 w-4" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-primary-600 py-4 text-lg font-bold text-white shadow-xl shadow-primary-500/20 hover:bg-primary-700 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {isLoading ? "Sending..." : <><Send className="h-5 w-5" /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
