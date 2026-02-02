import React, { useState, useRef } from 'react';
import { GenerateAdParams } from '../types';
import { Upload, X, Briefcase, Zap } from 'lucide-react';

interface InputFormProps {
  onSubmit: (params: GenerateAdParams) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productName.trim() || !productDescription.trim()) return;
    onSubmit({ productName, productDescription, image });
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-agency-dark border border-agency-gray rounded-xl p-8 shadow-2xl">
      <div className="flex items-center gap-3 mb-6 text-agency-accent">
        <Briefcase className="w-6 h-6 text-agency-gold" />
        <h2 className="text-xl font-serif font-bold tracking-wide">NEW PROJECT BRIEF</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="productName" className="block text-sm font-medium text-gray-400 mb-1">
            Product / Brand Name
          </label>
          <input
            id="productName"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full bg-agency-black border border-agency-gray rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-agency-gold focus:border-agency-gold outline-none transition-all placeholder-gray-600"
            placeholder="e.g. Lumina Smart Desk"
            disabled={isLoading}
          />
        </div>

        <div>
          <label htmlFor="productDescription" className="block text-sm font-medium text-gray-400 mb-1">
            Product Description & USP
          </label>
          <textarea
            id="productDescription"
            rows={4}
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className="w-full bg-agency-black border border-agency-gray rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-agency-gold focus:border-agency-gold outline-none transition-all placeholder-gray-600 resize-none"
            placeholder="Describe what the product does, who it's for, and why it's unique..."
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">
            Product Visual (Optional)
          </label>
          
          {!imagePreview ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed border-agency-gray rounded-lg p-8 text-center cursor-pointer transition-colors hover:border-agency-gold/50 hover:bg-agency-gray/20 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Upload className="w-8 h-8 mx-auto text-gray-500 mb-2" />
              <p className="text-sm text-gray-400">Click to upload product image</p>
              <p className="text-xs text-gray-600 mt-1">Supports JPG, PNG, WEBP</p>
            </div>
          ) : (
            <div className="relative w-full h-48 bg-black rounded-lg overflow-hidden border border-agency-gray group">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="w-full h-full object-contain opacity-80"
              />
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-2 right-2 p-1 bg-black/70 rounded-full text-white hover:bg-red-500/80 transition-colors"
                disabled={isLoading}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !productName || !productDescription}
          className={`w-full py-4 rounded-lg font-bold text-lg tracking-wider transition-all transform flex items-center justify-center gap-2
            ${isLoading 
              ? 'bg-agency-gray text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-agency-gold to-yellow-600 text-black hover:scale-[1.01] hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
            }`}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin h-5 w-5 border-2 border-black border-t-transparent rounded-full"></span>
              ANALYZING...
            </span>
          ) : (
            <>
              <Zap className="w-5 h-5 fill-current" />
              GENERATE CAMPAIGN
            </>
          )}
        </button>
      </form>
    </div>
  );
};
