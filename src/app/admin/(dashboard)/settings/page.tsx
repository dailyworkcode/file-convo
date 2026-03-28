"use client";

import { useState, useEffect } from "react";
import { Save, Globe, Shield, MessageSquare, AlertCircle, Share2, Sparkles, QrCode } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import ImageUpload from "@/components/admin/ImageUpload";

export default function SettingsPage() {
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Form State
  const [siteName, setSiteName] = useState("");
  const [siteLogo, setSiteLogo] = useState("");
  const [siteFavicon, setSiteFavicon] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDesc, setMetaDesc] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [isMaintenance, setIsMaintenance] = useState(false);
  const [socialLinks, setSocialLinks] = useState({
    github: "",
    twitter: "",
    linkedin: "",
    theme: "theme-emerald",
    font: "Inter",
    radius: "1",
    glassOpacity: "40",
    glassBlur: "12",
    paymentQR: "",
    upiId: ""
  });

  useEffect(() => {
    async function loadSettings() {
      const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).single();
      if (data) {
        setSiteName(data.site_name || "");
        setSiteLogo(data.site_logo || "");
        setSiteFavicon(data.site_favicon || "");
        setMetaTitle(data.meta_title_default || "");
        setMetaDesc(data.meta_description_default || "");
        setOgImage(data.og_image_default || "");
        setContactEmail(data.contact_email || "");
        setIsMaintenance(data.is_maintenance_mode || false);
        if (data.social_links) {
          setSocialLinks({
            github: data.social_links.github || "",
            twitter: data.social_links.twitter || "",
            linkedin: data.social_links.linkedin || "",
            theme: data.social_links.theme || "theme-emerald",
            font: data.social_links.font || "Inter",
            radius: data.social_links.radius || "1",
            glassOpacity: data.social_links.glassOpacity || "40",
            glassBlur: data.social_links.glassBlur || "12",
            paymentQR: data.social_links.paymentQR || "",
            upiId: data.social_links.upiId || ""
          });
        }
      } else if (error && error.code !== "PGRST116") {
        setError("Failed to load settings. Please ensure the site_settings table exists.");
      }
      setIsFetching(false);
    }
    loadSettings();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { error: updateError } = await supabase.from("site_settings").update({
        site_name: siteName,
        site_logo: siteLogo,
        site_favicon: siteFavicon,
        meta_title_default: metaTitle,
        meta_description_default: metaDesc,
        og_image_default: ogImage,
        contact_email: contactEmail,
        is_maintenance_mode: isMaintenance,
        social_links: socialLinks,
        updated_at: new Date().toISOString()
      }).eq("id", 1);

      if (updateError) throw updateError;
      
      setSuccess("Settings updated successfully!");
    } catch (err: any) {
      setError(err.message || "An error occurred while updating settings.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isFetching) {
    return <div className="p-8 text-center text-gray-500">Loading settings...</div>;
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Global Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your site branding, SEO, and contact details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="p-4 text-sm text-red-600 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-xl flex gap-3">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-4 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-900/50 rounded-xl">
            {success}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Site Identity */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <Globe className="h-5 w-5 text-indigo-500" />
                Site Identity
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Site Name</label>
                <input
                  type="text"
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <ImageUpload value={siteLogo} onChange={setSiteLogo} label="Site Logo" />
                <ImageUpload value={siteFavicon} onChange={setSiteFavicon} label="Favicon" />
              </div>
            </div>

            {/* Contact & Social */}
            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <MessageSquare className="h-5 w-5 text-emerald-500" />
                Contact & Social
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Contact Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub URL</label>
                  <input
                    type="text"
                    value={socialLinks.github}
                    onChange={(e) => setSocialLinks({...socialLinks, github: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Twitter URL</label>
                  <input
                    type="text"
                    value={socialLinks.twitter}
                    onChange={(e) => setSocialLinks({...socialLinks, twitter: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SEO & Status */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <Share2 className="h-5 w-5 text-amber-500" />
                Default SEO
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Meta Title Default</label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Meta Description</label>
                <textarea
                  value={metaDesc}
                  onChange={(e) => setMetaDesc(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white resize-none"
                />
              </div>

              <ImageUpload value={ogImage} onChange={setOgImage} label="Default Social Share Image" />
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <Sparkles className="h-5 w-5 text-indigo-500" />
                Branding & Appearance
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Website Theme</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: "theme-emerald", name: "Aurora Emerald", color: "bg-emerald-500" },
                    { id: "theme-violet", name: "Modern Violet", color: "bg-violet-500" },
                    { id: "theme-blue", name: "Ocean Blue", color: "bg-blue-500" },
                    { id: "theme-gold", name: "Sunset Gold", color: "bg-amber-500" },
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSocialLinks({ ...socialLinks, theme: theme.id })}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                        socialLinks.theme === theme.id 
                          ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/10 ring-1 ring-indigo-600" 
                          : "border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      <div className={`h-4 w-4 rounded-full ${theme.color}`} />
                      <span className="text-xs font-medium dark:text-gray-300">{theme.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Typography */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Typography</label>
                <div className="grid grid-cols-3 gap-3">
                  {["Inter", "Outfit", "Roboto"].map((font) => (
                    <button
                      key={font}
                      type="button"
                      onClick={() => setSocialLinks({ ...socialLinks, font })}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        socialLinks.font === font 
                          ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/10 ring-1 ring-indigo-600" 
                          : "border-gray-200 dark:border-zinc-800 hover:border-gray-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      <span className="text-xs font-semibold dark:text-gray-300">{font}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Corner Radius */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Corner Radius</label>
                  <span className="text-xs text-gray-500">{socialLinks.radius === "0" ? "Sharp" : socialLinks.radius === "1" ? "Balanced" : "Rounded"}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2" 
                  step="1"
                  value={socialLinks.radius}
                  onChange={(e) => setSocialLinks({ ...socialLinks, radius: e.target.value })}
                  className="w-full h-2 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Glassmorphism */}
              <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Glassmorphism Intensity</label>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Opacity</span>
                      <span>{socialLinks.glassOpacity}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="80" 
                      value={socialLinks.glassOpacity}
                      onChange={(e) => setSocialLinks({ ...socialLinks, glassOpacity: e.target.value })}
                      className="w-full h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Blur</span>
                      <span>{socialLinks.glassBlur}px</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="32" 
                      value={socialLinks.glassBlur}
                      onChange={(e) => setSocialLinks({ ...socialLinks, glassBlur: e.target.value })}
                      className="w-full h-1.5 bg-gray-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <Shield className="h-5 w-5 text-red-500" />
                Site Status
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-gray-100">Maintenance Mode</h4>
                  <p className="text-xs text-gray-500">Temporarily disable public access</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMaintenance(!isMaintenance)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isMaintenance ? "bg-red-500" : "bg-gray-200 dark:bg-zinc-800"}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isMaintenance ? "translate-x-6" : "translate-x-1"}`} />
                </button>
              </div>
            </div>

            {/* Payment Settings */}
            <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 font-semibold text-gray-900 dark:text-gray-100 border-b border-gray-100 dark:border-zinc-800 pb-4">
                <QrCode className="h-5 w-5 text-blue-500" />
                Payment Settings (QR Code)
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">UPI ID / Payment ID</label>
                  <input
                    type="text"
                    placeholder="e.g. user@upi"
                    value={socialLinks.upiId}
                    onChange={(e) => setSocialLinks({...socialLinks, upiId: e.target.value})}
                    className="w-full rounded-lg border border-gray-300 dark:border-zinc-700 bg-transparent px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 transition-all dark:text-white"
                  />
                </div>
                
                <ImageUpload 
                  value={socialLinks.paymentQR} 
                  onChange={(val) => setSocialLinks({...socialLinks, paymentQR: val})} 
                  label="Payment QR Code Image" 
                />
                <p className="text-xs text-gray-500 italic">
                  This QR code will be displayed on the checkout page for users to scan and pay.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save All Settings</>}
          </button>
        </div>
      </form>
    </div>
  );
}
