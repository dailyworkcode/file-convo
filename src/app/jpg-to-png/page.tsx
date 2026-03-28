"use client";

import dynamic from "next/dynamic";
import { FileImage } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function JpgToPngPage() {
    return (
        <ToolPage
            title="JPG to PNG"
            description="Convert JPG images to PNG format with transparency support."
            icon={FileImage}
            acceptedTypes={[".jpg", ".jpeg"]}
            action="jpg-to-png"
            color="bg-orange-600"
        />
    );
}
