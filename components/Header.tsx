
import React from 'react';
import { Camera, RefreshCw, Smartphone } from 'lucide-react';
import { CameraState } from '../types';

interface HeaderProps {
  cameraState: CameraState;
  onConnect: () => void;
}

const Header: React.FC<HeaderProps> = ({ cameraState, onConnect }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 p-2 rounded-lg">
            <Camera className="text-black w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Nikon D3200 Controller</h1>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${cameraState.isConnected ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}></span>
              <p className="text-xs text-slate-400 uppercase font-semibold">
                {cameraState.isConnected ? `Conectado: ${cameraState.deviceName}` : 'Desconectado'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onConnect}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
              cameraState.isConnected 
              ? 'bg-slate-800 text-slate-300 cursor-not-allowed' 
              : 'bg-white text-black hover:bg-slate-200 active:scale-95'
            }`}
            disabled={cameraState.isConnected}
          >
            {cameraState.isConnected ? <RefreshCw className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
            {cameraState.isConnected ? 'Cámara Lista' : 'Conectar USB/OTG'}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
