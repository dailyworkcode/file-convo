"use client";

import dynamic from "next/dynamic";
import { FileText } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PdfToDocPage() {
    return (
        <ToolPage
            title="PDF to Word"
            description="Convert your PDF documents to editable DOCX files accurately and quickly."
            icon={FileText}
            acceptedTypes={[".pdf"]}
            action="pdf-to-doc"
            color="bg-blue-600"
        />
    );
}
