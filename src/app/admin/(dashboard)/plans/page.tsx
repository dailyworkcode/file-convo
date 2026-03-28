import Link from "next/link";
import { Plus, Edit, CheckCircle2 } from "lucide-react";
import { createClient } from "@/utils/supabase/server";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteSubscriptionPlan } from "@/app/admin/actions";

export default async function PlansPage() {
  const supabase = await createClient();
  const { data: plans } = await supabase
    .from("subscription_plans")
    .select("*")
    .order("created_at", { ascending: false });

  const displayPlans = plans || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            Subscription Plans
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Manage pricing tiers, billing cycles, and included features.
          </p>
        </div>
        <Link 
          href="/admin/plans/add" 
          className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto transition-colors"
        >
          <Plus className="-ml-1 mr-2 h-4 w-4" />
          Add New Plan
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayPlans.map((plan) => {
          const features = Array.isArray(plan.features) ? plan.features : [];
          return (
            <div key={plan.id} className="rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-gray-200 dark:border-zinc-800 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{plan.name}</h3>
                    <span className={`inline-flex items-center mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      plan.status === 'Active' 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' 
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                    }`}>
                      {plan.status}
                    </span>
                  </div>
                  <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">${plan.price}</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 block">/{plan.interval}</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800/50">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300 mb-2">
                       <CheckCircle2 className="h-4 w-4 text-emerald-500 mr-2" />
                       {features.length} Included Features
                    </div>
                    <div className="text-sm font-medium mt-4 text-gray-900 dark:text-gray-100">
                      {(plan.subscribers || 0).toLocaleString()} Active Subscribers
                    </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-zinc-900/50 px-6 py-3 border-t border-gray-200 dark:border-zinc-800 flex justify-end gap-3">
                <Link href={`/admin/plans/edit/${plan.id}`} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 font-medium text-sm flex items-center">
                  <Edit className="h-4 w-4 mr-1" /> Edit
                </Link>
                <div className="ml-4 flex items-center">
                  <DeleteButton 
                    id={plan.id}
                     itemName={`the "${plan.name}" plan`}
                     onDelete={deleteSubscriptionPlan}
                  />
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Empty State Card */}
        <Link href="/admin/plans/add" className="rounded-xl border-2 border-dashed border-gray-300 dark:border-zinc-700 bg-transparent flex flex-col items-center justify-center p-6 text-center hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-gray-50 dark:hover:bg-zinc-800/30 transition-colors min-h-[250px] group cursor-pointer">
           <div className="h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="h-6 w-6" />
           </div>
           <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Create New Plan</h3>
           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs">
             Add a new pricing tier to offer more options to your users.
           </p>
        </Link>
      </div>
    </div>
  );
}
