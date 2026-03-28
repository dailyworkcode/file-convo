"use client";

import dynamic from "next/dynamic";
import { RotateCw } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function RotatePdfPage() {
    return (
        <ToolPage
            title="Rotate PDF"
            description="Rotate your PDF pages to the correct orientation in seconds."
            icon={RotateCw}
            acceptedTypes={[".pdf"]}
            action="rotate-pdf"
            color="bg-blue-700"
        />
    );
}
