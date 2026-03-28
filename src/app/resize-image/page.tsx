"use client";

import dynamic from "next/dynamic";
import { Maximize2 } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function ResizeImagePage() {
    return (
        <ToolPage
            title="Resize Image"
            description="Increase or decrease image dimensions by percentage or specific width/height."
            icon={Maximize2}
            acceptedTypes={[".jpg", ".jpeg", ".png", ".webp"]}
            action="resize-image"
            color="bg-teal-600"
        />
    );
}
