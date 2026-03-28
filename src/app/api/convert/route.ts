import { NextRequest, NextResponse } from "next/server";
import { imageToPdf } from "@/lib/converters/image-to-pdf";
import { docxToPdf } from "@/lib/converters/docx-to-pdf";
import { pdfToImage } from "@/lib/converters/pdf-to-image";
import { pdfToPpt } from "@/lib/converters/pdf-to-ppt";
import { pptToPdf } from "@/lib/converters/ppt-to-pdf";
import { pdfToDocx } from "@/lib/converters/pdf-to-docx";
import { excelToPdf } from "@/lib/converters/excel-to-pdf";
import { pdfToExcel } from "@/lib/converters/pdf-to-excel";
import { splitPdf } from "@/lib/converters/split-pdf";
import { rotatePdf } from "@/lib/converters/rotate-pdf";
import { pdfToText } from "@/lib/converters/pdf-to-text";
import { convertImage } from "@/lib/converters/image-converters";
import { convertVideo } from "@/lib/converters/video-converters";
import { ratelimit } from "@/lib/ratelimit";
import { createClient } from "@/utils/supabase/server";
import { PLAN_LIMITS, DEFAULT_PLAN } from "@/config/plans";

export async function POST(req: NextRequest) {
    // 1. Rate Limiting Check (Only if Upstash is configured)
    const hasUpstash = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN;
    
    if (hasUpstash) {
        try {
            const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
            const { success, limit, reset, remaining } = await ratelimit.limit(
                `ratelimit_${ip}`
            );

            if (!success) {
                return NextResponse.json(
                    { 
                        error: "Too many requests. Please try again later.",
                        limit,
                        remaining,
                        reset
                    }, 
                    { 
                        status: 429,
                        headers: {
                            "X-RateLimit-Limit": limit.toString(),
                            "X-RateLimit-Remaining": remaining.toString(),
                            "X-RateLimit-Reset": reset.toString(),
                        }
                    }
                );
            }
        } catch (e) {
            console.error("Rate limit check failed:", e);
            // We continue even if rate limiting fails to avoid blocking users due to config issues
        }
    }

    // 2. Plan Authorization Check
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    // Determine user plan. In a real app, this would come from a 'profiles' table.
    // We'll use metadata or default to Free/Guest.
    const userPlanName = user?.user_metadata?.plan_name || (user ? "Free" : "Guest");
    
    // Fetch limits from DB if available, otherwise fallback to config
    const { data: dbPlan } = await supabase
        .from("subscription_plans")
        .select("limits")
        .eq("name", userPlanName)
        .eq("status", "Active")
        .single();

    const limits = {
        ...(PLAN_LIMITS[userPlanName] || PLAN_LIMITS[DEFAULT_PLAN]),
        ...(dbPlan?.limits || {})
    };
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        
        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        const action = formData.get("action") as string;
        
        // 3. File Size Check
        const fileSizeMB = file.size / (1024 * 1024);
        const maxFileSizeMB = limits.max_size_mb || limits.maxFileSizeMB;
        
        if (fileSizeMB > maxFileSizeMB) {
            return NextResponse.json({ 
                error: `File too large. Your plan (${userPlanName}) limit is ${maxFileSizeMB}MB.`,
                limit: maxFileSizeMB,
                current: Math.round(fileSizeMB * 100) / 100
            }, { status: 403 });
        }

        // 4. Tool Access Check
        if (limits.allowedTools[0] !== "*" && !limits.allowedTools.includes(action)) {
            return NextResponse.json({ 
                error: `The '${action}' tool is not available in your ${userPlanName} plan. Please upgrade to unlock.`,
                action
            }, { status: 403 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        let resultBuffer: Buffer;
        let fileName: string;
        let contentType: string;

        switch (action) {
            case "image-to-pdf":
                resultBuffer = await imageToPdf([buffer]);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".pdf";
                contentType = "application/pdf";
                break;

            case "pdf-to-doc":
                resultBuffer = await pdfToDocx(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".docx";
                contentType = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                break;

            case "docx-to-pdf":
                resultBuffer = await docxToPdf(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".pdf";
                contentType = "application/pdf";
                break;

            case "pdf-to-image":
                const imageBuffers = await pdfToImage(buffer);
                resultBuffer = imageBuffers[0];
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".jpg";
                contentType = "image/jpeg";
                break;

            case "pdf-to-ppt":
                resultBuffer = await pdfToPpt(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".pptx";
                contentType = "application/vnd.openxmlformats-officedocument.presentationml.presentation";
                break;

            case "ppt-to-pdf":
                resultBuffer = await pptToPdf(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".pdf";
                contentType = "application/pdf";
                break;

            case "excel-to-pdf":
                resultBuffer = await excelToPdf(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".pdf";
                contentType = "application/pdf";
                break;

            case "pdf-to-excel":
                resultBuffer = await pdfToExcel(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".xlsx";
                contentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
                break;

            case "split-pdf":
                const pagesJson = formData.get("pages") as string;
                let pagesToKeep: number[] | undefined;
                if (pagesJson) {
                    try {
                        pagesToKeep = JSON.parse(pagesJson);
                    } catch (e) {
                        console.error("Failed to parse pages:", e);
                    }
                }
                resultBuffer = await splitPdf(buffer, { pagesToKeep });
                fileName = file.name.replace(/\.[^/.]+$/, "") + "-split.pdf";
                contentType = "application/pdf";
                break;
            
            case "rotate-pdf":
                resultBuffer = await rotatePdf(buffer);
                fileName = file.name.replace(/\.[^/.]+$/, "") + "-rotated.pdf";
                contentType = "application/pdf";
                break;

            case "jpg-to-png":
                resultBuffer = await convertImage(buffer, "png");
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".png";
                contentType = "image/png";
                break;
            
            case "png-to-jpg":
                resultBuffer = await convertImage(buffer, "jpeg");
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".jpg";
                contentType = "image/jpeg";
                break;
            
            case "webp-to-jpg":
                resultBuffer = await convertImage(buffer, "jpeg");
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".jpg";
                contentType = "image/jpeg";
                break;
            
            case "pdf-to-text":
                const text = await pdfToText(buffer);
                resultBuffer = Buffer.from(text);
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".txt";
                contentType = "text/plain";
                break;
            
            case "webm-to-mp4":
                resultBuffer = await convertVideo(buffer, "mp4");
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".mp4";
                contentType = "video/mp4";
                break;
            
            case "mp4-to-webm":
                resultBuffer = await convertVideo(buffer, "webm");
                fileName = file.name.replace(/\.[^/.]+$/, "") + ".webm";
                contentType = "video/webm";
                break;
            
            case "resize-image":
                const resizeMode = formData.get("resizeMode") as 'ratio' | 'dimensions';
                const percentage = parseInt(formData.get("percentage") as string) || undefined;
                const width = parseInt(formData.get("width") as string) || undefined;
                const height = parseInt(formData.get("height") as string) || undefined;
                
                // Detect format from original file
                const resizeFormat = file.type.includes('png') ? 'png' : (file.type.includes('webp') ? 'webp' : 'jpeg');
                
                resultBuffer = await convertImage(buffer, resizeFormat, {
                    resizeMode,
                    percentage,
                    width,
                    height
                });
                
                fileName = file.name;
                contentType = file.type;
                break;
            
            case "compress-image":
                const quality = parseInt(formData.get("quality") as string) || 80;
                const compressFormat = file.type.includes('png') ? 'png' : (file.type.includes('webp') ? 'webp' : 'jpeg');
                
                resultBuffer = await convertImage(buffer, compressFormat, { quality });
                
                fileName = file.name;
                contentType = file.type;
                break;

            default:
                return NextResponse.json({ error: "Invalid conversion action" }, { status: 400 });
        }

        return new Response(new Uint8Array(resultBuffer), {
            headers: {
                "Content-Type": contentType,
                "Content-Disposition": `attachment; filename="${encodeURIComponent(fileName)}"`,
            },
        });
    } catch (error: any) {
        console.error("Conversion error:", error);
        return NextResponse.json({
            error: error.message || "Conversion failed"
        }, { status: 500 });
    }
}
