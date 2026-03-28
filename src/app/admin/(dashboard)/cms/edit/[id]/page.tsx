"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, AlertCircle } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import Editor from "@/components/admin/Editor";
import ImageUpload from "@/components/admin/ImageUpload";

export default function CMSEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const supabase = createClient();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("Draft");
  const [imageUrl, setImageUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPage() {
      if (!id) return;
      const { data, error } = await supabase.from("cms_pages").select("*").eq("id", id).single();
      if (data) {
        setTitle(data.title || "");
        setSlug(data.slug || "");
        setContent(data.content || "");
        setStatus(data.status || "Draft");
        setImageUrl(data.image_url || "");
      } else if (error) {
        setError("Failed to load page data.");
      }
      setIsFetching(false);
    }
    loadPage();
  }, [id, supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase.from("cms_pages").update({
        title,
        slug: slug.startsWith("/") ? slug : `/${slug}`,
        content,
        status,
        image_url: imageUrl,
        last_edited: new Date().toISOString()
      }).eq("id", id);

      if (updateError) {
        throw updateError;
      }

      router.push("/admin/cms");
      router.refresh(); 
    } catch (err: any) {
      setError(err.message || "An error occurred while saving the page.");
      setIsLoading(false);
    }
  };

  if (isFetching) {
     return <div className="p-8 text-center text-gray-500">Loading page...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/cms" className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors text-gray-500 dark:text-gray-400">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Edit Page
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Update your content for {title}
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
              <div className="space-y-2 text-left">
                <label htmlFor="title" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Page Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g. Terms & Conditions"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Content
                </label>
                <Editor 
                  content={content} 
                  onChange={setContent} 
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm p-6 space-y-6">
              <div className="space-y-2 text-left">
                <label htmlFor="slug" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  URL Slug
                </label>
                <input
                  id="slug"
                  type="text"
                  placeholder="e.g. /terms"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2 text-left">
                <label htmlFor="status" className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Publish Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-md border border-gray-300 dark:border-zinc-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-colors dark:text-white"
                >
                  <option value="Draft" className="dark:bg-zinc-900">Draft</option>
                  <option value="Published" className="dark:bg-zinc-900">Published</option>
                </select>
              </div>

              <ImageUpload 
                value={imageUrl} 
                onChange={setImageUrl} 
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4">
          <Link href="/admin/cms" className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-50"
          >
            {isLoading ? "Saving..." : <><Save className="-ml-1 mr-2 h-4 w-4" />Update Page</>}
          </button>
        </div>
      </form>
    </div>
  );
}
