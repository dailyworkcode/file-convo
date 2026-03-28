"use client";

import dynamic from "next/dynamic";
import { RefreshCw } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function WebpToJpgPage() {
    return (
        <ToolPage
            title="WebP to JPG"
            description="Convert WebP images to standard JPG format for better compatibility."
            icon={RefreshCw}
            acceptedTypes={[".webp"]}
            action="webp-to-jpg"
            color="bg-yellow-600"
        />
    );
}
