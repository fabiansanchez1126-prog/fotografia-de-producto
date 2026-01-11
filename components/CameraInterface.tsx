
import React from 'react';
import { Camera, Settings, Timer, Image as ImageIcon, Sparkles } from 'lucide-react';
import { CameraState, CameraMode } from '../types';

interface CameraInterfaceProps {
  cameraState: CameraState;
  onCapture: () => void;
  onAiAssist: () => void;
}

const CameraInterface: React.FC<CameraInterfaceProps> = ({ cameraState, onCapture, onAiAssist }) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Viewfinder Placeholder */}
      <div className="relative aspect-[3/2] bg-black rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
        {!cameraState.isConnected ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 gap-4">
            <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800 animate-pulse">
              <Camera className="w-10 h-10" />
            </div>
            <p className="text-sm font-medium">Conecta tu Nikon D3200 para ver la vista previa</p>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
             {/* Note: WebUSB for D3200 is mostly for transfer. Real-time MJPEG stream is extremely complex without a bridge. 
                 We simulate the shooting experience. */}
             <div className="w-full h-full flex items-center justify-center bg-[url('https://picsum.photos/1200/800')] bg-cover opacity-30 grayscale">
                <div className="text-center text-white p-8">
                  <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl font-bold">Modo Remoto USB Activado</p>
                  <p className="text-sm text-slate-400">Listo para disparar</p>
                </div>
             </div>
             
             {/* UI Overlay */}
             <div className="absolute inset-0 border-[40px] border-black/20 pointer-events-none"></div>
             <div className="absolute top-4 left-4 flex gap-4">
               <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-xs font-mono">
                 F/5.6
               </div>
               <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-xs font-mono">
                 1/125
               </div>
               <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded border border-white/10 text-xs font-mono">
                 ISO 400
               </div>
             </div>
          </div>
        )}
        
        {cameraState.isCapturing && (
          <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-10 animate-flash">
            <div className="bg-black/80 px-6 py-3 rounded-full flex items-center gap-3">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span className="font-bold">CAPTURANDO...</span>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-4 gap-4">
        <button 
          onClick={onCapture}
          disabled={!cameraState.isConnected || cameraState.isCapturing}
          className="col-span-2 bg-yellow-500 hover:bg-yellow-400 active:scale-[0.98] disabled:bg-slate-800 disabled:text-slate-600 h-20 rounded-2xl flex flex-col items-center justify-center transition-all group"
        >
          <div className="w-8 h-8 bg-black rounded-full mb-1 flex items-center justify-center group-hover:scale-110 transition-transform">
            <div className="w-6 h-6 border-2 border-white rounded-full"></div>
          </div>
          <span className="text-black font-black uppercase text-xs tracking-widest">Disparar</span>
        </button>

        <button 
          onClick={onAiAssist}
          disabled={!cameraState.isConnected}
          className="bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-600 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all"
        >
          <Sparkles className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Asistente IA</span>
        </button>

        <button 
          className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all"
        >
          <Timer className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase">Timer</span>
        </button>
      </div>

      {/* Settings Grid */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="space-y-1">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Modo</label>
          <p className="font-bold text-slate-200">{CameraMode.MANUAL}</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Balance Blancos</label>
          <p className="font-bold text-slate-200">Auto (AWB)</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Formato</label>
          <p className="font-bold text-slate-200">RAW + JPEG L</p>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Enfoque</label>
          <p className="font-bold text-slate-200">AF-S Single</p>
        </div>
      </div>
    </div>
  );
};

export default CameraInterface;
