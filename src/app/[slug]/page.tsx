import { createClient } from "@/utils/supabase/server";
import { notFound } from "next/navigation";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slugTarget = `/${resolvedParams.slug}`;
  const supabase = await createClient();
  const { data: page } = await supabase.from("cms_pages").select("title").eq("slug", slugTarget).eq("status", "Published").single();
  
  if (!page) {
    return { title: "Page Not Found | FileMorph" };
  }
  
  return {
    title: `${page.title} | FileMorph`,
  };
}

export default async function CMSPage({ params }: PageProps) {
  const resolvedParams = await params;
  const slugTarget = `/${resolvedParams.slug}`;
  
  const supabase = await createClient();
  const { data: page } = await supabase
    .from("cms_pages")
    .select("*")
    .eq("slug", slugTarget)
    .eq("status", "Published")
    .single();

  if (!page) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {page.image_url && (
            <div className="mb-8 overflow-hidden rounded-3xl border border-secondary-200 dark:border-secondary-800 shadow-lg">
                <img 
                    src={page.image_url} 
                    alt={page.title} 
                    className="w-full h-auto object-cover max-h-[400px]"
                />
            </div>
        )}
        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 sm:p-12 shadow-sm border border-secondary-200 dark:border-secondary-800">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-8 pb-8 border-b border-secondary-200 dark:border-secondary-800">
            {page.title}
          </h1>
          <div 
            className="prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-a:text-primary-600 dark:prose-a:text-primary-500 hover:prose-a:text-primary-500 prose-img:rounded-2xl prose-blockquote:border-primary-500 prose-blockquote:bg-primary-50/50 dark:prose-blockquote:bg-primary-900/10"
            dangerouslySetInnerHTML={{ __html: page.content || "" }}
          />
        </div>
      </div>
    </div>
  );
}
