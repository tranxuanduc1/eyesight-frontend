"use client";

import { useRef, useCallback, DragEvent, ChangeEvent } from 'react';

interface ImageUploadProps {
  side: 'left' | 'right';
  onImageSelect: (side: 'left' | 'right', file: File | null) => void;
  selectedImage: File | null;
}

export default function ImageUpload({ side, onImageSelect, selectedImage }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onImageSelect(side, files[0]);
    }
  }, [side, onImageSelect]);

  const handleClick = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, []);

  const handleFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onImageSelect(side, e.target.files[0]);
    }
  }, [side, onImageSelect]);

  const handleRemoveImage = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelect(side, null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [side, onImageSelect]);

  return (
    <div 
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
        selectedImage 
          ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
          : 'border-gray-300 hover:border-blue-400 dark:border-gray-600'
      }`}
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />
      
      {selectedImage ? (
        <div className="relative">
          <div className="font-medium text-green-700 dark:text-green-300 mb-2">
            {side === 'left' ? 'Left' : 'Right'} Eye Image
          </div>
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-48 flex items-center justify-center overflow-hidden">
            <span className="text-gray-500">Image Preview</span>
          </div>
          <button 
            type="button"
            className="mt-2 text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            onClick={handleRemoveImage}
          >
            Remove Image
          </button>
        </div>
      ) : (
        <div>
          <div className="mx-auto bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mb-3"></div>
          <p className="font-medium text-gray-700 dark:text-gray-300">{side === 'left' ? 'Left' : 'Right'} Eye</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Click or drag image to upload</p>
        </div>
      )}
    </div>
  );
}