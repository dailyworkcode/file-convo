"use client";

import dynamic from "next/dynamic";
import { Merge } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function MergePdfPage() {
    return (
        <ToolPage
            title="Merge PDF"
            description="Combine multiple PDF files into a single document in seconds."
            icon={Merge}
            acceptedTypes={[".pdf"]}
            action="merge-pdf"
            color="bg-purple-600"
        />
    );
}
