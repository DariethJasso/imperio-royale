"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, Copy } from "lucide-react";
import DeckDialog from "@/components/DeckDialog";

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

const decks: Deck[] = [
  {
    id: 1,
    name: "Mazo de Classic Logbait",
    creator: "Pro Player",
    arena: "Arena 15",
    winRate: "7.5/10",
    difficulty: "Alta",
    avgElixir: "3.1",
    cards: [
      { name: "Cohete", image: "🚀" },
      { name: "Tronco", image: "🪵" },
      { name: "Pandilla de duendes", image: "👹" },
      { name: "Caballero", image: "⚔️" },
      { name: "Barril de duendes", image: "🛢️" },
      { name: "Princesa", image: "👸" },
      { name: "Torre Infernal", image: "🔥" },
      { name: "Duendes con lanza", image: "🗡️" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante."
  },
  {
    id: 2,
    name: "Montapuercos 2.6 Rápido",
    creator: "Meta Master",
    arena: "Arena 14",
    winRate: "7.8/10",
    difficulty: "Media",
    avgElixir: "2.6",
    cards: [
      { name: "Montapuercos", image: "🐷" },
      { name: "Mosquetero", image: "🎯" },
      { name: "Torre Infernal", image: "🔥" },
      { name: "Cañón", image: "💣" },
      { name: "Tronco", image: "🪵" },
      { name: "Bola de fuego", image: "🔥" },
      { name: "Duendes con lanza", image: "🗡️" },
      { name: "Espíritu de hielo", image: "❄️" }
    ],
    strategy: "Mazo de ciclo rápido que se basa en defender eficientemente y contraatacar con el Montapuercos. El bajo costo de elixir permite ciclar rápidamente y aplicar presión constante. Defiende con el Cañón y la Torre Infernal, y usa el Mosquetero para soporte tanto en ataque como en defensa."
  },
  {
    id: 3,
    name: "P.E.K.K.A. Bridge Spam",
    creator: "Elite Gamer",
    arena: "Arena 15",
    winRate: "7.2/10",
    difficulty: "Media",
    avgElixir: "3.8",
    cards: [
      { name: "P.E.K.K.A.", image: "🤖" },
      { name: "Ariete de batalla", image: "🐏" },
      { name: "Bandida", image: "🏴‍☠️" },
      { name: "Electrocutador", image: "⚡" },
      { name: "Veneno", image: "☠️" },
      { name: "Descarga", image: "⚡" },
      { name: "Duendes reales", image: "👑" },
      { name: "Espíritu de fuego", image: "🔥" }
    ],
    strategy: "Estrategia agresiva que busca aplicar presión en ambos carriles. Usa el Ariete de batalla y la Bandida para ataques rápidos al puente. La P.E.K.K.A. es tu defensa principal contra tanques enemigos. El Electrocutador resetea tropas cargadas y el Veneno controla enjambres."
  },
  {
    id: 4,
    name: "Golem Doble Dragón",
    creator: "Tank Master",
    arena: "Arena 13",
    winRate: "7.0/10",
    difficulty: "Baja",
    avgElixir: "4.3",
    cards: [
      { name: "Golem", image: "🗿" },
      { name: "Dragón infernal", image: "🐉" },
      { name: "Bebé dragón", image: "🐲" },
      { name: "Megaesbirro", image: "👿" },
      { name: "Rayo", image: "⚡" },
      { name: "Tornado", image: "🌪️" },
      { name: "Leñador", image: "🪓" },
      { name: "Guardias", image: "🛡️" }
    ],
    strategy: "Mazo beatdown clásico. Acumula elixir y lanza un Golem en la parte trasera. Apoya con dragones y el Leñador. Usa el Rayo para eliminar defensas enemigas y el Tornado para agrupar tropas. Los Guardias defienden contra ataques terrestres mientras acumulas para tu push."
  },
  {
    id: 5,
    name: "X-Bow Cycle 2.9",
    creator: "Siege Pro",
    arena: "Arena 15",
    winRate: "7.6/10",
    difficulty: "Muy Alta",
    avgElixir: "2.9",
    cards: [
      { name: "Ballesta X", image: "🏹" },
      { name: "Tesla", image: "⚡" },
      { name: "Caballero", image: "⚔️" },
      { name: "Arqueras", image: "🏹" },
      { name: "Duendes con lanza", image: "🗡️" },
      { name: "Tronco", image: "🪵" },
      { name: "Bola de fuego", image: "🔥" },
      { name: "Espíritu de hielo", image: "❄️" }
    ],
    strategy: "Mazo de asedio que requiere alta habilidad. Coloca la Ballesta X en el puente y defiéndela con Tesla y tropas baratas. Cicla rápidamente para tener siempre la Ballesta disponible. Usa la Bola de fuego para eliminar tropas que amenacen tu Ballesta. Requiere excelente gestión de elixir."
  },
  {
    id: 6,
    name: "Miner Control Poison",
    creator: "Control King",
    arena: "Arena 14",
    winRate: "7.4/10",
    difficulty: "Alta",
    avgElixir: "3.3",
    cards: [
      { name: "Minero", image: "⛏️" },
      { name: "Veneno", image: "☠️" },
      { name: "Valquiria", image: "⚔️" },
      { name: "Megacaballero", image: "🤺" },
      { name: "Murciélagos", image: "🦇" },
      { name: "Duendes con lanza", image: "🗡️" },
      { name: "Tronco", image: "🪵" },
      { name: "Espíritu de electro", image: "⚡" }
    ],
    strategy: "Mazo de control que usa al Minero como condición de victoria. Defiende con el Megacaballero y la Valquiria, luego contraataca con el Minero apoyado por Veneno. Los Murciélagos y Duendes con lanza aplican presión adicional. Controla el ritmo del juego y castiga errores del oponente."
  }
];

export default function MazosPage() {
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);
  const [filter, setFilter] = useState("EXPLORAR MAZOS POPULARES");

  const filters = ["EXPLORAR MAZOS POPULARES", "ORDENAR POR ARENA"];

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-16">
        <div className="mb-6 sm:mb-8">
          <p className="text-blue-400 font-bold text-xs sm:text-sm mb-2 uppercase tracking-wider">MEJORA TU ESTRATEGIA</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 sm:mb-4">LABORATORIO DE MAZOS</h1>
          <p className="text-gray-400 font-semibold text-sm sm:text-base">
            Descubre los mejores mazos meta, crea tu propia estrategia y domina la arena.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
          {filters.map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                filter === filterOption
                  ? "bg-blue-600 text-white"
                  : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 hover:text-white border border-blue-900"
              }`}
            >
              {filterOption}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {decks.map((deck) => (
            <div
              key={deck.id}
              className="bg-[#0d1425] rounded-xl p-5 hover:bg-[#111829] transition-all group"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  ⚡ {deck.avgElixir} elixir
                </div>
                <div className="flex items-center gap-1 text-red-400 text-sm font-bold">
                  <TrendingUp className="w-4 h-4" />
                  {deck.winRate}
                </div>
              </div>

              {/* Deck Name */}
              <h3 className="text-xl font-black text-white mb-1">{deck.name}</h3>
              <p className="text-gray-400 text-sm mb-4">Creado por: <span className="text-white font-semibold">{deck.creator}</span></p>

              {/* Cards Grid */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {deck.cards.map((card, index) => (
                  <div
                    key={index}
                    className="bg-[#1a2235] rounded-lg p-2 flex flex-col items-center justify-center aspect-square hover:bg-[#222b40] transition-colors"
                  >
                    <span className="text-2xl mb-1">{card.image}</span>
                    <span className="text-white text-[10px] font-bold text-center leading-tight">{card.name}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-gray-800">
                <button
                  onClick={() => setSelectedDeck(deck)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-all"
                >
                  Ver Detalles
                </button>
                <button
                  onClick={async () => {
                    const deckCode = `DECK_${deck.id}_${deck.name.replace(/\s+/g, '_').toUpperCase()}`;
                    try {
                      await navigator.clipboard.writeText(deckCode);
                      alert("✅ ¡Código copiado!");
                    } catch (err) {
                      alert("❌ Error al copiar");
                    }
                  }}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copiar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      
      {selectedDeck && (
        <DeckDialog
          deck={selectedDeck}
          onClose={() => setSelectedDeck(null)}
        />
      )}
    </div>
  );
}
