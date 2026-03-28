"use client";

import dynamic from "next/dynamic";
import { Image as ImageIcon } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function PngToJpgPage() {
    return (
        <ToolPage
            title="PNG to JPG"
            description="Convert PNG images to JPG format to reduce file size."
            icon={ImageIcon}
            acceptedTypes={[".png"]}
            action="png-to-jpg"
            color="bg-orange-500"
        />
    );
}
