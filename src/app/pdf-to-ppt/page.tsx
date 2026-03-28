"use client";

import dynamic from "next/dynamic";
import { Presentation } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PdfToPptPage() {
    return (
        <ToolPage
            title="PDF to PPT"
            description="Convert your PDF slides into editable PowerPoint presentations effortlessly."
            icon={Presentation}
            acceptedTypes={[".pdf"]}
            action="pdf-to-ppt"
            color="bg-orange-600"
        />
    );
}
