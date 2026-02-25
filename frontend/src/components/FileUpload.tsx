import React, { useState, useRef } from 'react';
import { Upload, X, FileText, Image as ImageIcon, Video, Trash2, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

interface FileUploadProps {
    onFilesChange: (files: File[]) => void;
    maxFiles?: number;
    maxSizeMB?: number;
    allowedTypes?: string[];
}

export const FileUpload: React.FC<FileUploadProps> = ({
    onFilesChange,
    maxFiles = 5,
    maxSizeMB = 10,
    allowedTypes = ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png', '.mp4']
}) => {
    const [files, setFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            addFiles(Array.from(e.target.files));
        }
    };

    const addFiles = (newFiles: File[]) => {
        const validFiles: File[] = [];
        let errorMsg = '';

        if (files.length + newFiles.length > maxFiles) {
            errorMsg = `Maximum ${maxFiles} files allowed.`;
        } else {
            newFiles.forEach(file => {
                const ext = '.' + file.name.split('.').pop()?.toLowerCase();
                const sizeMB = file.size / (1024 * 1024);

                if (!allowedTypes.includes(ext)) {
                    errorMsg = `Unsupported file type: ${ext}`;
                } else if (sizeMB > maxSizeMB) {
                    errorMsg = `File ${file.name} exceeds ${maxSizeMB}MB limit.`;
                } else {
                    validFiles.push(file);
                }
            });
        }

        if (errorMsg) {
            toast.error(errorMsg);
        }

        if (validFiles.length > 0) {
            const updatedFiles = [...files, ...validFiles];
            setFiles(updatedFiles);
            onFilesChange(updatedFiles);
        }
    };

    const removeFile = (index: number) => {
        const updatedFiles = files.filter((_, i) => i !== index);
        setFiles(updatedFiles);
        onFilesChange(updatedFiles);
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(Array.from(e.dataTransfer.files));
    };

    const getFileIcon = (fileName: string) => {
        const ext = fileName.split('.').pop()?.toLowerCase();
        if (['jpg', 'jpeg', 'png'].includes(ext || '')) return <ImageIcon className="h-5 w-5 text-blue-500" />;
        if (ext === 'mp4') return <Video className="h-5 w-5 text-purple-500" />;
        if (ext === 'pdf') return <FileText className="h-5 w-5 text-red-500" />;
        return <FileText className="h-5 w-5 text-gray-500" />;
    };

    return (
        <div className="space-y-4">
            <div
                className={`border-2 border-dashed rounded-xl p-6 transition-all flex flex-col items-center justify-center cursor-pointer ${isDragging ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'
                    }`}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    multiple
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept={allowedTypes.join(',')}
                />
                <div className="bg-primary/10 p-3 rounded-full mb-3">
                    <Upload className="h-6 w-6 text-primary" />
                </div>
                <p className="font-medium text-sm">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">
                    PDF, DOCX, TXT, JPG, PNG, MP4 (Max {maxSizeMB}MB)
                </p>
            </div>

            {files.length > 0 && (
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Uploaded Files ({files.length}/{maxFiles})
                        </h4>
                    </div>
                    <div className="grid gap-2">
                        {files.map((file, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between p-3 bg-muted/30 rounded-lg group hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex items-center gap-3 overflow-hidden">
                                    {getFileIcon(file.name)}
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-medium truncate">{file.name}</span>
                                        <span className="text-[10px] text-muted-foreground">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(index);
                                    }}
                                    className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
