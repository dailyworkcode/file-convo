"use client";

import { useState } from "react";
import FileUploader from "@/components/converter/FileUploader";
import ConversionProgress from "@/components/converter/ConversionProgress";
import { LucideIcon, Download, ArrowLeft, Trash2, Undo2, Loader2 } from "lucide-react";
import { PDFDocument } from "pdf-lib";
// pdfjs is loaded lazily to avoid SSR and initialization issues
import Link from "next/link";
import { cn } from "@/utils/cn";
import { useEffect } from "react";

interface ToolPageProps {
    title: string;
    description: string;
    icon: LucideIcon;
    acceptedTypes: string[];
    action: string;
    color: string;
}

export default function ToolPage({ title, description, icon: Icon, acceptedTypes, action, color }: ToolPageProps) {
    const [file, setFile] = useState<File | null>(null);
    const [files, setFiles] = useState<File[]>([]);
    const [status, setStatus] = useState<"idle" | "uploading" | "converting" | "completed" | "error">("idle");
    const [error, setError] = useState<string | null>(null);
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const [resultFileName, setResultFileName] = useState<string>("");
    const [pageCount, setPageCount] = useState<number>(0);
    const [deletedPages, setDeletedPages] = useState<Set<number>>(new Set());
    const [thumbnails, setThumbnails] = useState<string[]>([]);
    const [isGeneratingThumbnails, setIsGeneratingThumbnails] = useState(false);
    const [pdfjsLib, setPdfjsLib] = useState<any>(null);

    // Image resizing options
    const [resizeMode, setResizeMode] = useState<'ratio' | 'dimensions'>('ratio');
    const [percentage, setPercentage] = useState<number>(50);
    const [width, setWidth] = useState<number>(0);
    const [height, setHeight] = useState<number>(0);
    const [quality, setQuality] = useState<number>(80);

    // Initialize pdfjs-dist only on the client
    useEffect(() => {
        const initPdfjs = async () => {
            try {
                // Use the legacy build which is very stable in v4
                const mod = await import("pdfjs-dist/legacy/build/pdf.mjs");
                
                if (mod && mod.GlobalWorkerOptions) {
                    mod.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${mod.version}/legacy/build/pdf.worker.min.mjs`;
                    setPdfjsLib(mod);
                    console.log("pdfjs-dist v4 initialized successfully");
                }
            } catch (err) {
                console.error("Failed to initialize pdfjs-dist:", err);
            }
        };
        initPdfjs();
    }, []);

    const isMergeAction = action === "merge-pdf";

    const handleFileSelect = async (selected: File | File[]) => {
        if (Array.isArray(selected)) {
            setFiles(selected);
            setFile(null);
            setPageCount(0);
            setDeletedPages(new Set());
        } else {
            setFile(selected);
            setFiles([]);
            setDeletedPages(new Set());

            if (action === "split-pdf" && selected.type === "application/pdf") {
                try {
                    const arrayBuffer = await selected.arrayBuffer();
                    const pdfDoc = await PDFDocument.load(arrayBuffer);
                    const count = pdfDoc.getPageCount();
                    setPageCount(count);
                    generateThumbnails(arrayBuffer, count);
                } catch (err) {
                    console.error("Error loading PDF:", err);
                    setPageCount(0);
                }
            } else {
                setPageCount(0);
                setThumbnails([]);
            }
        }
    };

    const generateThumbnails = async (arrayBuffer: ArrayBuffer, count: number) => {
        if (!pdfjsLib) {
            console.error("pdfjsLib not initialized yet");
            return;
        }

        setIsGeneratingThumbnails(true);
        setThumbnails([]);
        const newThumbnails: string[] = [];

        try {
            const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
            const pdf = await loadingTask.promise;

            for (let i = 1; i <= count; i++) {
                const page = await pdf.getPage(i);
                const viewport = page.getViewport({ scale: 0.3 }); // Small scale for thumbnails
                const canvas = document.createElement("canvas");
                const context = canvas.getContext("2d");
                if (context) {
                    canvas.height = viewport.height;
                    canvas.width = viewport.width;
                    // @ts-ignore - pdfjs types can be tricky in different versions
                    await page.render({ canvasContext: context, viewport }).promise;
                    newThumbnails.push(canvas.toDataURL());
                    // Update periodically for better UX
                    if (i % 2 === 0 || i === count) {
                        setThumbnails([...newThumbnails]);
                    }
                }
            }
        } catch (err) {
            console.error("Error generating thumbnails:", err);
        } finally {
            setIsGeneratingThumbnails(false);
        }
    };

    const handleConvert = async () => {
        if (!file && (!isMergeAction || files.length === 0)) return;

        setStatus("uploading");
        setError(null);

        const formData = new FormData();
        if (isMergeAction) {
            if (files.length < 2) {
                setError("Please select at least 2 files to merge");
                setStatus("idle");
                return;
            }
            files.forEach(f => formData.append("files", f));
        } else {
            if (!file) return;
            formData.append("file", file);
            formData.append("action", action);

            if (action === "split-pdf" && pageCount > 0) {
                const pagesToKeep = Array.from({ length: pageCount }, (_, i) => i)
                    .filter(i => !deletedPages.has(i));
                formData.append("pages", JSON.stringify(pagesToKeep));
            }

            if (action === "resize-image") {
                formData.append("resizeMode", resizeMode);
                if (resizeMode === "ratio") {
                    formData.append("percentage", percentage.toString());
                } else {
                    formData.append("width", width.toString());
                    formData.append("height", height.toString());
                }
            }

            if (action === "compress-image") {
                formData.append("quality", quality.toString());
            }
        }

        try {
            // Simulate small delay for UI feedback
            await new Promise(resolve => setTimeout(resolve, 500));
            setStatus("converting");

            const apiUrl = isMergeAction ? "/api/convert/merge" : "/api/convert";
            const response = await fetch(apiUrl, {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || "Conversion failed");
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            // Get filename from header or fallback
            const contentDisposition = response.headers.get("Content-Disposition");
            let fileName = "converted-file";
            if (contentDisposition) {
                const match = contentDisposition.match(/filename="(.+)"/);
                if (match) fileName = match[1];
            }

            setDownloadUrl(url);
            setResultFileName(fileName);
            setStatus("completed");
        } catch (err: any) {
            setError(err.message);
            setStatus("error");
        }
    };

    const reset = () => {
        setFile(null);
        setFiles([]);
        setStatus("idle");
        setError(null);
        setDownloadUrl(null);
    };

    return (
        <div className="container mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
            <Link
                href="/"
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to all tools
            </Link>

            <div className="mx-auto max-w-3xl">
                <div className="mb-12 text-center">
                    <div className={cn(
                        "mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl text-white shadow-xl shadow-primary-500/10",
                        color
                    )}>
                        <Icon className="h-10 w-10" />
                    </div>
                    <h1 className="mb-4 text-4xl font-bold tracking-tight text-secondary-900 dark:text-white">
                        {title}
                    </h1>
                    <p className="text-lg text-secondary-600 dark:text-secondary-400">
                        {description}
                    </p>
                </div>

                <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-white p-5 sm:p-8 shadow-2xl shadow-primary-500/5 dark:bg-card">
                    {status === "idle" || status === "error" ? (
                        <div className="space-y-8">
                            <FileUploader
                                onFileSelect={handleFileSelect}
                                acceptedTypes={acceptedTypes}
                                allowMultiple={isMergeAction}
                                label={isMergeAction ? "Select PDF files to merge" : undefined}
                            />
                            {error && (
                                <div className="text-center text-sm font-medium text-red-600">
                                    {error}
                                </div>
                            )}

                            {action === "split-pdf" && file && pageCount > 0 && (
                                <div className="mt-8 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-bold text-secondary-900 dark:text-white">
                                            Select Pages to Keep
                                        </h3>
                                        <div className="flex items-center gap-4">
                                            {isGeneratingThumbnails && (
                                                <div className="flex items-center gap-2 text-sm text-secondary-500">
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                    Loading previews...
                                                </div>
                                            )}
                                            <p className="text-sm text-secondary-500">
                                                {pageCount - deletedPages.size} of {pageCount} pages selected
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
                                        {Array.from({ length: pageCount }, (_, i) => (
                                            <div
                                                key={i}
                                                className={cn(
                                                    "group relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-xl border-2 transition-all",
                                                    deletedPages.has(i)
                                                        ? "border-secondary-100 bg-secondary-50/50 opacity-60 dark:border-secondary-800 dark:bg-secondary-900/20"
                                                        : "border-primary-100 bg-primary-50/30 hover:border-primary-300 dark:border-primary-900/20 dark:bg-primary-900/10"
                                                )}
                                            >
                                                {thumbnails[i] ? (
                                                    <img
                                                        src={thumbnails[i]}
                                                        alt={`Page ${i + 1}`}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <span className={cn(
                                                        "text-lg font-bold",
                                                        deletedPages.has(i) ? "text-secondary-400" : "text-primary-700 dark:text-primary-400"
                                                    )}>
                                                        {i + 1}
                                                    </span>
                                                )}

                                                {/* Badge with page number */}
                                                <div className="absolute top-2 left-2 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[10px] font-bold text-secondary-900 shadow-sm dark:bg-secondary-900/90 dark:text-white">
                                                    {i + 1}
                                                </div>

                                                <button
                                                    onClick={() => {
                                                        const newDeleted = new Set(deletedPages);
                                                        if (newDeleted.has(i)) {
                                                            newDeleted.delete(i);
                                                        } else {
                                                            newDeleted.add(i);
                                                        }
                                                        setDeletedPages(newDeleted);
                                                    }}
                                                    className={cn(
                                                        "absolute inset-0 flex items-center justify-center rounded-xl opacity-0 transition-opacity group-hover:opacity-100 bg-black/5 dark:bg-white/5",
                                                    )}
                                                    title={deletedPages.has(i) ? "Restore Page" : "Delete Page"}
                                                >
                                                    <div className={cn(
                                                        "flex h-8 w-8 items-center justify-center rounded-full text-white shadow-lg",
                                                        deletedPages.has(i) ? "bg-green-500" : "bg-red-500"
                                                    )}>
                                                        {deletedPages.has(i) ? <Undo2 className="h-4 w-4" /> : <Trash2 className="h-4 w-4" />}
                                                    </div>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {action === "resize-image" && file && (
                                <div className="mt-8 rounded-2xl border border-secondary-100 bg-secondary-50/30 p-6 dark:border-secondary-800 dark:bg-secondary-900/10">
                                    <h3 className="mb-4 text-lg font-bold text-secondary-900 dark:text-white">Resize Options</h3>
                                    <div className="space-y-6">
                                        <div className="flex gap-4">
                                            <button
                                                onClick={() => setResizeMode('ratio')}
                                                className={cn(
                                                    "flex-1 rounded-xl py-2 text-sm font-medium transition-all",
                                                    resizeMode === 'ratio'
                                                        ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
                                                        : "bg-white text-secondary-600 hover:bg-secondary-50 dark:bg-secondary-800 dark:text-secondary-400"
                                                )}
                                            >
                                                By Percentage
                                            </button>
                                            <button
                                                onClick={() => setResizeMode('dimensions')}
                                                className={cn(
                                                    "flex-1 rounded-xl py-2 text-sm font-medium transition-all",
                                                    resizeMode === 'dimensions'
                                                        ? "bg-primary-600 text-white shadow-lg shadow-primary-500/20"
                                                        : "bg-white text-secondary-600 hover:bg-secondary-50 dark:bg-secondary-800 dark:text-secondary-400"
                                                )}
                                            >
                                                By Dimensions
                                            </button>
                                        </div>

                                        {resizeMode === 'ratio' ? (
                                            <div className="space-y-2">
                                                <div className="flex justify-between">
                                                    <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                                                        Scale Percentage
                                                    </label>
                                                    <span className="text-sm font-bold text-primary-600">{percentage}%</span>
                                                </div>
                                                <input
                                                    type="range"
                                                    min="1"
                                                    max="500"
                                                    value={percentage}
                                                    onChange={(e) => setPercentage(parseInt(e.target.value))}
                                                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-secondary-200 accent-primary-600 dark:bg-secondary-700"
                                                />
                                                <div className="flex justify-between text-[10px] text-secondary-400">
                                                    <span>1% (Smaller)</span>
                                                    <span>100% (Original)</span>
                                                    <span>500% (Larger)</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Width (px)</label>
                                                    <input
                                                        type="number"
                                                        value={width || ""}
                                                        onChange={(e) => setWidth(parseInt(e.target.value) || 0)}
                                                        placeholder="Auto"
                                                        className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-2 outline-none focus:border-primary-500 dark:border-secondary-700 dark:bg-secondary-800"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">Height (px)</label>
                                                    <input
                                                        type="number"
                                                        value={height || ""}
                                                        onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                                                        placeholder="Auto"
                                                        className="w-full rounded-xl border border-secondary-200 bg-white px-4 py-2 outline-none focus:border-primary-500 dark:border-secondary-700 dark:bg-secondary-800"
                                                    />
                                                </div>
                                                <p className="col-span-2 text-xs text-secondary-400">
                                                    Leave one field blank to maintain aspect ratio.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {action === "compress-image" && file && (
                                <div className="mt-8 rounded-2xl border border-secondary-100 bg-secondary-50/30 p-6 dark:border-secondary-800 dark:bg-secondary-900/10">
                                    <h3 className="mb-4 text-lg font-bold text-secondary-900 dark:text-white">Compression Quality</h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between">
                                            <label className="text-sm font-medium text-secondary-700 dark:text-secondary-300">
                                                Quality Level
                                            </label>
                                            <span className="text-sm font-bold text-primary-600">{quality}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="10"
                                            max="100"
                                            value={quality}
                                            onChange={(e) => setQuality(parseInt(e.target.value))}
                                            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-secondary-200 accent-primary-600 dark:bg-secondary-700"
                                        />
                                        <div className="flex justify-between text-[10px] text-secondary-400">
                                            <span>Low quality (Best size)</span>
                                            <span>High quality (Best look)</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(file || (isMergeAction && files.length > 0)) && (
                                <button
                                    onClick={handleConvert}
                                    disabled={action === "split-pdf" && deletedPages.size === pageCount}
                                    className="w-full rounded-2xl bg-primary-600 py-4 text-lg font-bold text-white transition-all hover:bg-primary-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isMergeAction ? "Merge PDFs" : (action === "split-pdf" ? "Split & Save PDF" : "Convert Now")}
                                </button>
                            )}
                            {error && (
                                <div className="text-center text-sm font-medium text-red-600">
                                    {error}
                                </div>
                            )}
                        </div>
                    ) : status === "completed" ? (
                        <div className="space-y-8 text-center">
                            <div className="mx-auto flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/20">
                                <Download className="h-8 w-8 sm:h-10 sm:w-10" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-secondary-900 dark:text-white">Conversion Successful!</h3>
                                <p className="mt-2 text-secondary-600 dark:text-secondary-400">Your file is ready for download.</p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <a
                                    href={downloadUrl!}
                                    download={resultFileName}
                                    className="flex items-center justify-center gap-2 rounded-2xl bg-primary-600 py-4 text-lg font-bold text-white transition-all hover:bg-primary-700 active:scale-[0.98]"
                                >
                                    <Download className="h-5 w-5" />
                                    Download {resultFileName}
                                </a>
                                <button
                                    onClick={reset}
                                    className="text-sm font-medium text-secondary-500 transition-colors hover:text-secondary-900 dark:text-secondary-400 dark:hover:text-white"
                                >
                                    Convert another file
                                </button>
                            </div>
                        </div>
                    ) : (
                        <ConversionProgress status={status} />
                    )}
                </div>

                <div className="mt-16 text-center">
                    <h2 className="mb-6 text-2xl font-bold text-secondary-900 dark:text-white">How it works</h2>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div>
                            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 font-bold">1</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-400">Upload your file using the drag & drop area above.</p>
                        </div>
                        <div>
                            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 font-bold">2</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-400">Click &quot;Convert Now&quot; and wait a few seconds for processing.</p>
                        </div>
                        <div>
                            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 font-bold">3</div>
                            <p className="text-sm text-secondary-600 dark:text-secondary-400">Download your converted file and you&apos;re done!</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
