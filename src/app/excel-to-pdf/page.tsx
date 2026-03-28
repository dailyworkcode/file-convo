"use client";

import dynamic from "next/dynamic";
import { Table } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function ExcelToPdfPage() {
    return (
        <ToolPage
            title="Excel to PDF"
            description="Convert your Excel spreadsheets to professional PDF documents."
            icon={Table}
            acceptedTypes={[".xlsx", ".xls"]}
            action="excel-to-pdf"
            color="bg-emerald-600"
        />
    );
}
