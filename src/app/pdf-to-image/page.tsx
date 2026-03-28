"use client";

import dynamic from "next/dynamic";
import { Image as ImageIcon } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PdfToImagePage() {
    return (
        <ToolPage
            title="PDF to Image"
            description="Convert your PDF pages into high-quality image files."
            icon={ImageIcon}
            acceptedTypes={[".pdf"]}
            action="pdf-to-image"
            color="bg-indigo-500"
        />
    );
}
