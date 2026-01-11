
import React from 'react';
import { Sparkles, Lightbulb, Layout, Settings as SettingsIcon } from 'lucide-react';
import { AiAdvice } from '../types';

interface AiAssistantProps {
  advice: AiAdvice | null;
  loading: boolean;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ advice, loading }) => {
  if (!advice && !loading) return (
    <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4">
      <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center">
        <Sparkles className="text-indigo-400 w-6 h-6" />
      </div>
      <div>
        <h3 className="font-bold text-indigo-100">Consultar al Experto IA</h3>
        <p className="text-xs text-indigo-300/60 mt-1 max-w-[200px]">Captura una foto para obtener consejos personalizados sobre luz y composición.</p>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-slate-800 bg-indigo-500/5 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-indigo-400" />
        <h2 className="font-bold text-sm uppercase tracking-wider text-indigo-200">Asistente de Fotografía</h2>
      </div>

      <div className="p-5 space-y-6">
        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-slate-800 rounded w-3/4"></div>
            <div className="h-20 bg-slate-800 rounded"></div>
            <div className="h-4 bg-slate-800 rounded w-1/2"></div>
            <div className="h-20 bg-slate-800 rounded"></div>
          </div>
        ) : advice && (
          <>
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-yellow-500">
                <Lightbulb className="w-4 h-4" />
                <h3 className="text-xs font-black uppercase tracking-widest">Iluminación</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed border-l-2 border-yellow-500/30 pl-3">
                {advice.lighting}
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-blue-500">
                <Layout className="w-4 h-4" />
                <h3 className="text-xs font-black uppercase tracking-widest">Composición</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed border-l-2 border-blue-500/30 pl-3">
                {advice.composition}
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-green-500">
                <SettingsIcon className="w-4 h-4" />
                <h3 className="text-xs font-black uppercase tracking-widest">Ajustes Recomendados</h3>
              </div>
              <div className="bg-green-500/5 rounded-xl p-3 border border-green-500/10">
                <p className="text-sm text-green-200/80 italic font-medium">
                  {advice.settings}
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default AiAssistant;
