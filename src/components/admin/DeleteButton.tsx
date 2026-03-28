"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";

interface DeleteButtonProps {
  id: number;
  onDelete: (id: number) => Promise<void>;
  itemName: string;
}

export function DeleteButton({ id, onDelete, itemName }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${itemName}? This cannot be undone.`)) {
      startTransition(async () => {
        try {
           await onDelete(id);
        } catch (err) {
           alert("Failed to delete.");
        }
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 disabled:opacity-50 transition-colors"
      title="Delete"
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Delete</span>
    </button>
  );
}
