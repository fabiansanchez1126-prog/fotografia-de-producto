
import React from 'react';
import { CapturedImage } from '../types';
import { Download, Trash2, Maximize2 } from 'lucide-react';

interface GalleryProps {
  images: CapturedImage[];
  onDelete: (id: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onDelete }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="font-bold flex items-center gap-2">
          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
          Sesión Actual
        </h2>
        <span className="text-xs text-slate-500 font-medium">{images.length} imágenes</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        {images.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-2 opacity-50">
            <div className="w-12 h-12 border-2 border-dashed border-slate-700 rounded-lg flex items-center justify-center">
              <span className="text-xl">+</span>
            </div>
            <p className="text-xs font-medium uppercase tracking-tight">Sin capturas recientes</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {images.map((img) => (
              <div key={img.id} className="group relative aspect-square bg-black rounded-lg overflow-hidden border border-slate-800 hover:border-yellow-500/50 transition-colors">
                <img src={img.url} alt={img.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2 gap-2">
                  <div className="flex justify-between items-center">
                    <button className="p-1.5 bg-white/10 backdrop-blur-md rounded-md hover:bg-white/20 transition-colors">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex gap-1">
                      <button className="p-1.5 bg-white/10 backdrop-blur-md rounded-md hover:bg-white/20 transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => onDelete(img.id)}
                        className="p-1.5 bg-red-500/20 backdrop-blur-md rounded-md hover:bg-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-400 group-hover:text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
