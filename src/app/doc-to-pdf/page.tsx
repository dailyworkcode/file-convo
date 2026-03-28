"use client";

import dynamic from "next/dynamic";
import { FileDown } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function DocToPdfPage() {
    return (
        <ToolPage
            title="Word to PDF"
            description="Convert your Word documents to stable and portable PDF format."
            icon={FileDown}
            acceptedTypes={[".docx", ".doc"]}
            action="docx-to-pdf"
            color="bg-blue-500"
        />
    );
}
