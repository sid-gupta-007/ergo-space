import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, X, ScanEye, ArrowUpRight } from 'lucide-react';
import { ImageFile } from '../types';

interface ImageUploadProps {
  onImageSelected: (image: ImageFile | null) => void;
  selectedImage: ImageFile | null;
  disabled?: boolean;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, selectedImage, disabled, inputRef }) => {
  // Use local ref if no external ref is provided, though external is preferred for the trigger functionality
  const localRef = useRef<HTMLInputElement>(null);
  const fileInputRef = inputRef || localRef;
  
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64String = (event.target?.result as string).split(',')[1];
      onImageSelected({
        file,
        previewUrl: URL.createObjectURL(file),
        base64: base64String,
        mimeType: file.type
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fileInputRef.current) fileInputRef.current.value = '';
    onImageSelected(null);
  };

  if (selectedImage) {
    return (
      <div className="relative h-full min-h-[300px] w-full rounded-[2rem] overflow-hidden border border-violet-700/50 shadow-2xl shadow-violet-950/50 group bg-violet-900/50">
        <img 
          src={selectedImage.previewUrl} 
          alt="Workspace preview" 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-40 transition-all duration-500"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
            <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-full border border-white/20 text-white font-semibold flex items-center gap-2">
                <ScanEye className="w-5 h-5" />
                <span>Ready to Analyze</span>
            </div>
        </div>
        {!disabled && (
          <button 
            onClick={clearImage}
            className="absolute top-4 right-4 bg-black/40 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md border border-white/10 transition-all z-20"
            title="Remove image"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={() => !disabled && fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative h-full min-h-[300px] flex flex-col items-center justify-center
        group border border-dashed rounded-[2rem] p-8 text-center cursor-pointer transition-all duration-500 ease-out overflow-hidden
        ${isDragging 
          ? 'border-white bg-violet-800/60' 
          : 'border-violet-700 hover:border-violet-400 bg-violet-900/20 hover:bg-violet-800/30'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
        disabled={disabled}
      />
      
      <div className="relative z-10 flex flex-col items-center gap-6 transform group-hover:scale-105 transition-transform duration-300">
        <div className={`
          p-5 rounded-3xl backdrop-blur-sm border border-white/10 shadow-xl
          ${isDragging ? 'bg-white/20 text-white' : 'bg-violet-800/50 text-violet-300 group-hover:bg-violet-700/50 group-hover:text-white'}
          transition-colors duration-300
        `}>
          {isDragging ? <UploadCloud className="w-10 h-10" /> : <ImageIcon className="w-10 h-10" />}
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2 text-xl font-bold text-white">
             <span>Upload Workspace</span>
             <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 translate-x-1" />
          </div>
          <p className="text-sm text-violet-300 max-w-[240px] leading-relaxed">
            Drag photo here or click to browse
          </p>
        </div>
        
        <div className="flex gap-2">
          {['JPG', 'PNG', 'WEBP'].map(fmt => (
            <span key={fmt} className="text-[10px] font-bold text-violet-400 bg-violet-950/50 px-3 py-1 rounded-full border border-violet-800/50">
                {fmt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};