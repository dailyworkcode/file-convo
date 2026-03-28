"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Plus, X, AlertCircle } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import ImageUpload from "@/components/admin/ImageUpload";

export default function PlanEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const supabase = createClient();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [interval, setInterval] = useState("Monthly");
  const [status, setStatus] = useState("Active");
  const [imageUrl, setImageUrl] = useState("");
  const [features, setFeatures] = useState<string[]>([""]);
  const [maxFileSize, setMaxFileSize] = useState("10");
  const [dailyLimit, setDailyLimit] = useState("5");
  
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPlan() {
      if (!id) return;
      const { data, error } = await supabase.from("subscription_plans").select("*").eq("id", id).single();
      if (data) {
        setName(data.name || "");
        setPrice(data.price?.toString() || "");
        setInterval(data.interval || "Monthly");
        setStatus(data.status || "Active");
        setImageUrl(data.image_url || "");
        setFeatures(Array.isArray(data.features) && data.features.length > 0 ? data.features : [""]);
        if (data.limits) {
          setMaxFileSize(data.limits.max_size_mb?.toString() || "10");
          setDailyLimit(data.limits.daily_limit?.toString() || "5");
        }
      } else if (error) {
        setError("Failed to load plan data.");
      }
      setIsFetching(false);
    }
    loadPlan();
  }, [id, supabase]);

  const handleAddFeature = () => {
    setFeatures([...features, ""]);
  };

  const handleUpdateFeature = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const handleRemoveFeature = (index: number) => {
    if (features.length === 1) return;
    const newFeatures = features.filter((_, i) => i !== index);
    setFeatures(newFeatures);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const cleanFeatures = features.filter(f => f.trim() !== "");

    try {
      const { error: updateError } = await supabase.from("subscription_plans").update({
        name,
        price: parseFloat(price) || 0,
        interval,
        status,
        image_url: imageUrl,
        features: cleanFeatures,
        limits: {
          max_size_mb: parseInt(maxFileSize) || 0,
          daily_limit: parseInt(dailyLimit) || 0
        }
      }).eq("id", id);

      if (updateError) {
        throw updateError;
      }

      router.push("/admin/plans");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred while updating the plan.");
      setIsLoading(false);
    }
  };

  if (isFetching) {
     return <div className="p-8 text-center text-gray-500">Loading plan...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/plans" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors text-gray-500 dark:text-gray-400">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Edit Pricing Plan
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Update your subscription tier {name}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-3 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-lg flex gap-2 items-start">
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2 text-left">
                  <label htmlFor="name" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Plan Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. Pro Plan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                    required
                  />
                </div>
                
                <div className="space-y-2 text-left">
                  <label htmlFor="price" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Price (USD)
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500 sm:text-sm">$</span>
                    </div>
                    <input
                      id="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent py-2 pl-7 pr-3 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-zinc-800">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Plan Features
                  </label>
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium flex items-center"
                  >
                    <Plus className="h-4 w-4 mr-1" /> Add Feature
                  </button>
                </div>
                
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex flex-row items-center gap-2">
                      <div className="flex-1">
                        <input
                          type="text"
                          placeholder={`Feature ${index + 1}`}
                          value={feature}
                          onChange={(e) => handleUpdateFeature(index, e.target.value)}
                          className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                          required
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(index)}
                        disabled={features.length === 1}
                        className="p-2 text-gray-400 hover:text-red-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2 pt-4 border-t border-gray-100 dark:border-zinc-800/50">
                <div className="space-y-2 text-left">
                  <label htmlFor="maxFileSize" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Max File Size (MB)
                  </label>
                  <input
                    id="maxFileSize"
                    type="number"
                    placeholder="10"
                    value={maxFileSize}
                    onChange={(e) => setMaxFileSize(e.target.value)}
                    className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                    required
                  />
                </div>
                
                <div className="space-y-2 text-left">
                  <label htmlFor="dailyLimit" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Daily Conversion Limit
                  </label>
                  <input
                    id="dailyLimit"
                    type="number"
                    placeholder="5"
                    value={dailyLimit}
                    onChange={(e) => setDailyLimit(e.target.value)}
                    className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6 space-y-6">
              <div className="space-y-2 text-left">
                <label htmlFor="interval" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Billing Cycle
                </label>
                <select
                  id="interval"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                >
                  <option value="Monthly" className="dark:bg-zinc-900">Monthly</option>
                  <option value="Yearly" className="dark:bg-zinc-900">Yearly</option>
                  <option value="One-time" className="dark:bg-zinc-900">One-time</option>
                  <option value="Forever" className="dark:bg-zinc-900">Free (Forever)</option>
                </select>
              </div>

              <div className="space-y-2 text-left">
                <label htmlFor="status" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Plan Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                >
                  <option value="Active" className="dark:bg-zinc-900">Active</option>
                  <option value="Draft" className="dark:bg-zinc-900">Draft</option>
                  <option value="Archived" className="dark:bg-zinc-900">Archived</option>
                </select>
              </div>

              <ImageUpload 
                value={imageUrl} 
                onChange={setImageUrl} 
                label="Plan Icon/Image"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/plans" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
          >
            {isLoading ? "Saving..." : <><Save className="-ml-1 mr-2 h-4 w-4" />Update Plan</>}
          </button>
        </div>
      </form>
    </div>
  );
}
