"use client";

import dynamic from "next/dynamic";
import { Video } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function WebmToMp4Page() {
    return (
        <ToolPage
            title="WebM to MP4"
            description="Convert WebM videos to the more widely compatible MP4 format."
            icon={Video}
            acceptedTypes={[".webm"]}
            action="webm-to-mp4"
            color="bg-red-600"
        />
    );
}
