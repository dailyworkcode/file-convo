"use client";

import dynamic from "next/dynamic";
import { FileSpreadsheet } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PdfToExcelPage() {
    return (
        <ToolPage
            title="PDF to Excel"
            description="Extract data from PDF tables and convert them to editable Excel sheets."
            icon={FileSpreadsheet}
            acceptedTypes={[".pdf"]}
            action="pdf-to-excel"
            color="bg-emerald-500"
        />
    );
}
