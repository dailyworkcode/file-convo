"use client";

import dynamic from "next/dynamic";
import { FileVideo } from "lucide-react";

const ToolPage = dynamic(() => import("@/components/converter/ToolPage"), {
    ssr: false,
});

export default function Mp4ToWebmPage() {
    return (
        <ToolPage
            title="MP4 to WebM"
            description="Convert MP4 videos to WebM format for high-quality web playback."
            icon={FileVideo}
            acceptedTypes={[".mp4"]}
            action="mp4-to-webm"
            color="bg-red-500"
        />
    );
}
