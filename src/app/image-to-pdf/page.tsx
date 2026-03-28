"use client";

import ToolPage from "@/components/converter/ToolPage";
import { Image as ImageIcon } from "lucide-react";

export default function ImageToPdfPage() {
    return (
        <ToolPage
            title="Image to PDF"
            description="Transform your JPG, PNG, and other images into a professional PDF document."
            icon={ImageIcon}
            acceptedTypes={[".jpg", ".jpeg", ".png", ".webp"]}
            action="image-to-pdf"
            color="bg-indigo-600"
        />
    );
}
