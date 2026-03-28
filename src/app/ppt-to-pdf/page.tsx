"use client";

import dynamic from "next/dynamic";
import { FileVideo } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PptToPdfPage() {
    return (
        <ToolPage
            title="PPT to PDF"
            description="Convert your PowerPoint presentations to professional PDF documents."
            icon={FileVideo}
            acceptedTypes={[".pptx", ".ppt"]}
            action="ppt-to-pdf"
            color="bg-orange-500"
        />
    );
}
