import { AlertTriangle, RefreshCcw } from 'lucide-react';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="p-8 bg-red-50 rounded-xl border border-red-100 flex flex-col items-center justify-center text-center w-full mt-6">
      <AlertTriangle className="w-10 h-10 text-red-500 mb-3" />
      <h3 className="text-lg font-bold text-red-800 mb-1">Oups, quelque chose s'est mal passé</h3>
      <p className="text-red-600 mb-4">{message || "Impossible de charger les données."}</p>
      
      {onRetry && (
        <button 
          onClick={onRetry} 
          className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium shadow-sm"
        >
          <RefreshCcw className="w-4 h-4" /> Réessayer
        </button>
      )}
    </div>
  );
}