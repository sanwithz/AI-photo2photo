import React, { useCallback, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedFile, onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  if (selectedFile) {
    return (
      <div className="relative group w-full h-64 rounded-xl overflow-hidden border border-studio-700 bg-studio-800 shadow-2xl">
        <img 
          src={URL.createObjectURL(selectedFile)} 
          alt="Preview" 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onFileSelect(null)}
            className="bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-full backdrop-blur-sm transition-transform hover:scale-110"
          >
            <X size={20} />
          </button>
        </div>
        <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur text-xs text-white px-2 py-1 rounded">
          Source: {selectedFile.name}
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full h-64 rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center cursor-pointer group
        ${isDragging 
          ? 'border-studio-accent bg-studio-accent/5' 
          : 'border-studio-700 bg-studio-800/50 hover:border-studio-muted hover:bg-studio-800'
        }`}
    >
      <input 
        type="file" 
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      
      <div className="flex flex-col items-center gap-4 text-studio-muted group-hover:text-white transition-colors">
        <div className={`p-4 rounded-full bg-studio-700/50 ${isDragging ? 'text-studio-accent' : ''}`}>
          <Upload size={32} />
        </div>
        <div className="text-center">
          <p className="font-medium text-lg">Drop your rough photo here</p>
          <p className="text-sm opacity-60 mt-1">or click to browse</p>
        </div>
        <div className="flex items-center gap-2 text-xs opacity-40 mt-2">
          <ImageIcon size={14} />
          <span>Supports JPG, PNG</span>
        </div>
      </div>
    </div>
  );
};