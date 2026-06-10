"use client";

import { X, Copy, TrendingUp } from "lucide-react";
import { useEffect } from "react";

interface Card {
  name: string;
  image: string;
}

interface Deck {
  id: number;
  name: string;
  creator: string;
  arena: string;
  winRate: string;
  difficulty: string;
  cards: Card[];
  strategy: string;
  avgElixir: string;
}

interface DeckDialogProps {
  deck: Deck;
  onClose: () => void;
}

export default function DeckDialog({ deck, onClose }: DeckDialogProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleCopyDeck = async () => {
    // Generar un código de mazo simulado (en producción vendría de la API)
    const deckCode = `DECK_${deck.id}_${deck.name.replace(/\s+/g, '_').toUpperCase()}`;
    
    try {
      await navigator.clipboard.writeText(deckCode);
      alert("✅ ¡Código del mazo copiado al portapapeles!\n\nPega este código en Clash Royale para importar el mazo.");
    } catch (err) {
      alert("❌ Error al copiar el código. Inténtalo de nuevo.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#0d1425] border border-blue-800/50 rounded-2xl overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 flex items-center justify-center bg-blue-900/50 hover:bg-blue-800/70 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-yellow-400 text-sm font-bold">{deck.arena}</span>
              <span className="flex items-center gap-1 text-red-400 text-sm font-bold">
                <TrendingUp className="w-4 h-4" />
                {deck.winRate}
              </span>
            </div>
            <h2 className="text-4xl font-black text-white mb-2">{deck.name}</h2>
            <p className="text-gray-400 text-sm">Creado por <span className="text-white font-semibold">{deck.creator}</span></p>
          </div>

          {/* Cards Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wide">Cartas del Mazo</h3>
              <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-3 py-1.5">
                <span className="text-yellow-400 font-bold text-xs">⚡ Promedio:</span>
                <span className="text-yellow-400 font-black text-lg">{deck.avgElixir}</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {deck.cards.map((card, index) => (
                <div
                  key={index}
                  className="bg-[#1a2235] border border-blue-800/30 rounded-xl p-4 flex flex-col items-center justify-center aspect-square hover:bg-[#222b40] hover:border-blue-600/50 transition-all"
                >
                  <span className="text-5xl mb-2">{card.image}</span>
                  <span className="text-white text-xs font-bold text-center leading-tight">{card.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strategy Section */}
          <div className="mb-8">
            <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wide mb-3">Estrategia de Juego</h3>
            <p className="text-gray-300 text-sm leading-relaxed bg-blue-950/20 border border-blue-800/30 rounded-lg p-4">
              {deck.strategy}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleCopyDeck}
              className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-black py-4 rounded-xl text-sm uppercase tracking-wide transition-all shadow-lg shadow-yellow-500/20 hover:shadow-yellow-500/40"
            >
              Copiar Mazo al Juego
            </button>
            <button
              onClick={onClose}
              className="bg-blue-900/30 hover:bg-blue-800/40 border border-blue-700/50 text-blue-400 font-bold px-8 py-4 rounded-xl text-sm uppercase tracking-wide transition-all"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
