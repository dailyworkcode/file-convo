"use client";

import dynamic from "next/dynamic";
import { FileSearch } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PdfToTextPage() {
    return (
        <ToolPage
            title="PDF to Text"
            description="Extract text from your PDF documents and save it as a TXT file."
            icon={FileSearch}
            acceptedTypes={[".pdf"]}
            action="pdf-to-text"
            color="bg-slate-700"
        />
    );
}
