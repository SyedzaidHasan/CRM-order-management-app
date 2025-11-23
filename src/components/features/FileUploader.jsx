import React, { useCallback, useState } from 'react';
import { Upload, X, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { mockApi } from '../../services/mockApi';

const FileUploader = ({ onFilesChange, maxFiles = 5, maxSizeMB = 15 }) => {
    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const validateFile = (file) => {
        // Check file type
        const validTypes = ['image/jpeg', 'image/png', 'image/svg+xml', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            return 'Invalid file type. Only JPG, PNG, SVG, and PDF are allowed.';
        }

        // Check file size
        if (file.size > maxSizeMB * 1024 * 1024) {
            return `File size exceeds ${maxSizeMB}MB limit.`;
        }

        return null;
    };

    const processFiles = async (newFiles) => {
        setError('');
        setUploading(true);

        const validFiles = [];
        const currentCount = files.length;

        if (currentCount + newFiles.length > maxFiles) {
            setError(`You can only upload a maximum of ${maxFiles} files.`);
            setUploading(false);
            return;
        }

        for (const file of newFiles) {
            const validationError = validateFile(file);
            if (validationError) {
                setError(validationError);
                continue;
            }

            try {
                // Simulate upload to server
                const uploadedFile = await mockApi.uploads.upload(file);
                validFiles.push(uploadedFile);
            } catch (err) {
                console.error('Upload failed', err);
                setError('Failed to upload one or more files.');
            }
        }

        if (validFiles.length > 0) {
            const updatedFiles = [...files, ...validFiles];
            setFiles(updatedFiles);
            onFilesChange(updatedFiles);
        }

        setUploading(false);
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        await processFiles(droppedFiles);
    };

    const handleFileInput = async (e) => {
        const selectedFiles = Array.from(e.target.files);
        await processFiles(selectedFiles);
    };

    const removeFile = (fileId) => {
        const updatedFiles = files.filter(f => f.id !== fileId);
        setFiles(updatedFiles);
        onFilesChange(updatedFiles);
    };

    return (
        <div className="w-full">
            <div
                className={clsx(
                    "border-2 border-dashed rounded-xl p-8 text-center transition-colors duration-200 ease-in-out cursor-pointer",
                    isDragging ? "border-teal-500 bg-teal-50" : "border-gray-300 hover:border-teal-400",
                    uploading && "opacity-50 cursor-not-allowed"
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => !uploading && document.getElementById('file-input').click()}
            >
                <input
                    id="file-input"
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileInput}
                    disabled={uploading}
                    accept=".jpg,.jpeg,.png,.svg,.pdf"
                />

                <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="p-3 bg-teal-100 rounded-full text-teal-600">
                        <Upload className="w-8 h-8" />
                    </div>
                    <div className="text-gray-700 font-medium">
                        <span className="text-teal-600">Click to upload</span> or drag and drop
                    </div>
                    <p className="text-sm text-gray-500">
                        SVG, PNG, JPG or PDF (max. {maxSizeMB}MB)
                    </p>
                </div>
            </div>

            {error && (
                <div className="mt-3 flex items-center text-sm text-red-600 bg-red-50 p-2 rounded-lg">
                    <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                    {error}
                </div>
            )}

            {files.length > 0 && (
                <div className="mt-6 space-y-3">
                    <h4 className="text-sm font-medium text-gray-700">Uploaded Files ({files.length}/{maxFiles})</h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {files.map((file) => (
                            <div key={file.id} className="flex items-center p-3 bg-white border border-gray-200 rounded-lg shadow-sm">
                                <div className="flex-shrink-0 h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                                    {file.type.includes('image') ? (
                                        <img src={file.url} alt="preview" className="h-10 w-10 object-cover rounded-lg" />
                                    ) : (
                                        <FileText className="w-6 h-6" />
                                    )}
                                </div>
                                <div className="ml-3 flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                    <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeFile(file.id)}
                                    className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FileUploader;
