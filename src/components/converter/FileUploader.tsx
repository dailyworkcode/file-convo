"use client";

import { useState, useRef } from "react";
import { Upload, X, File, AlertCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { motion, AnimatePresence } from "framer-motion";

interface FileUploaderProps {
    onFileSelect: (file: File | File[]) => void;
    acceptedTypes: string[];
    maxSizeMB?: number;
    allowMultiple?: boolean;
    label?: string;
}

export default function FileUploader({ onFileSelect, acceptedTypes, maxSizeMB = 10, allowMultiple = false, label }: FileUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const validateFile = (file: File) => {
        const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();

        // Check if acceptedTypes contains the extension or the mime type
        const isTypeAccepted = acceptedTypes.some(type =>
            fileExtension === type.toLowerCase() || file.type.match(type.replace("*", ".*"))
        );

        if (!isTypeAccepted) {
            setError(`Invalid file type. Accepted: ${acceptedTypes.join(", ")}`);
            return false;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            setError(`File is too large. Maximum size is ${maxSizeMB}MB.`);
            return false;
        }

        setError(null);
        return true;
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const files = Array.from(e.dataTransfer.files);
            const validFiles = files.filter(validateFile);

            if (validFiles.length > 0) {
                if (allowMultiple) {
                    const newFiles = [...selectedFiles, ...validFiles];
                    setSelectedFiles(newFiles);
                    onFileSelect(newFiles);
                } else {
                    const file = validFiles[0];
                    setSelectedFiles([file]);
                    onFileSelect(file);
                }
            }
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const files = Array.from(e.target.files);
            const validFiles = files.filter(validateFile);

            if (validFiles.length > 0) {
                if (allowMultiple) {
                    const newFiles = [...selectedFiles, ...validFiles];
                    setSelectedFiles(newFiles);
                    onFileSelect(newFiles);
                } else {
                    const file = validFiles[0];
                    setSelectedFiles([file]);
                    onFileSelect(file);
                }
            }
        }
    };

    const removeFile = (index: number) => {
        const newFiles = selectedFiles.filter((_, i) => i !== index);
        setSelectedFiles(newFiles);
        if (allowMultiple) {
            onFileSelect(newFiles);
        } else {
            // This case shouldn't really happen with index, but for safety:
            if (newFiles.length === 0 && inputRef.current) inputRef.current.value = "";
        }
    };

    return (
        <div className="w-full">
            <AnimatePresence mode="wait">
                {selectedFiles.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={cn(
                            "relative flex flex-col items-center justify-center rounded-[2rem] border-2 border-dashed p-8 sm:p-12 transition-all cursor-pointer",
                            isDragging
                                ? "border-primary-500 bg-primary-50/50 dark:bg-primary-900/10"
                                : "border-secondary-200 bg-secondary-50/30 hover:border-primary-300 hover:bg-white dark:border-secondary-800 dark:bg-secondary-900/10 dark:hover:border-primary-700"
                        )}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => inputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={inputRef}
                            className="hidden"
                            accept={acceptedTypes.join(",")}
                            multiple={allowMultiple}
                            onChange={handleFileInput}
                        />

                        <div className="mb-4 sm:mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl bg-white text-primary-600 shadow-xl shadow-primary-500/10 dark:bg-secondary-900">
                            <Upload className="h-8 w-8 sm:h-10 sm:w-10" />
                        </div>

                        <h3 className="mb-2 text-2xl font-bold text-secondary-900 dark:text-white text-center">
                            {label || "Choose a file or drag it here"}
                        </h3>
                        <p className="text-secondary-500 dark:text-secondary-400">
                            Maximum file size: {maxSizeMB}MB
                        </p>

                        {error && (
                            <div className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-sm font-medium text-red-600 dark:bg-red-900/20 dark:text-red-400">
                                <AlertCircle className="h-4 w-4" />
                                {error}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <div className="space-y-4">
                        <AnimatePresence>
                            {selectedFiles.map((file, index) => (
                                <motion.div
                                    key={`${file.name}-${index}`}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex items-center justify-between rounded-3xl border border-secondary-200 bg-white p-4 sm:p-6 shadow-sm dark:border-secondary-800 dark:bg-card"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-100 text-secondary-600 dark:bg-secondary-800 dark:text-secondary-400">
                                            <File className="h-7 w-7" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-secondary-900 dark:text-white line-clamp-1">
                                                {file.name}
                                            </h4>
                                            <p className="text-sm text-secondary-500 dark:text-secondary-400">
                                                {(file.size / (1024 * 1024)).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => removeFile(index)}
                                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-100 text-secondary-600 transition-colors hover:bg-secondary-200 hover:text-secondary-900 dark:bg-secondary-800 dark:text-secondary-400 dark:hover:bg-secondary-700 dark:hover:text-white"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {allowMultiple && (
                            <button
                                onClick={() => inputRef.current?.click()}
                                className="w-full rounded-2xl border-2 border-dashed border-secondary-200 py-4 text-sm font-medium text-secondary-500 transition-all hover:border-primary-300 hover:text-primary-600 dark:border-secondary-800 dark:hover:border-primary-700"
                            >
                                <input
                                    type="file"
                                    ref={inputRef}
                                    className="hidden"
                                    accept={acceptedTypes.join(",")}
                                    multiple
                                    onChange={handleFileInput}
                                />
                                + Add more files
                            </button>
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
