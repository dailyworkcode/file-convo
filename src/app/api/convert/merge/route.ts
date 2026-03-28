import { NextRequest, NextResponse } from "next/server";
import { mergePdfs } from "@/lib/converters/merge-pdf";

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const files = formData.getAll("files") as File[];

        if (!files || files.length < 2) {
            return NextResponse.json({ error: "Please upload at least 2 PDF files to merge" }, { status: 400 });
        }

        const buffers: Buffer[] = [];
        for (const file of files) {
            buffers.push(Buffer.from(await file.arrayBuffer()));
        }

        const mergedBuffer = await mergePdfs(buffers);
        const fileName = "merged-document.pdf";

        return new Response(new Uint8Array(mergedBuffer), {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": `attachment; filename="${fileName}"`,
            },
        });
    } catch (error: any) {
        console.error("Merge PDF error:", error);
        return NextResponse.json({
            error: error.message || "Merge failed"
        }, { status: 500 });
    }
}
