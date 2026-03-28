"use client";

import dynamic from "next/dynamic";
import { Minimize2 } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function CompressImagePage() {
    return (
        <ToolPage
            title="Compress Image"
            description="Reduce image file size by optimizing quality without significant visual loss."
            icon={Minimize2}
            acceptedTypes={[".jpg", ".jpeg", ".png", ".webp"]}
            action="compress-image"
            color="bg-teal-500"
        />
    );
}
