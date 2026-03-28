"use client";

import dynamic from "next/dynamic";
import { Scissors } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function SplitPdfPage() {
    return (
        <ToolPage
            title="Split PDF"
            description="Extract pages from your PDF or split it into multiple documents."
            icon={Scissors}
            acceptedTypes={[".pdf"]}
            action="split-pdf"
            color="bg-rose-600"
        />
    );
}
