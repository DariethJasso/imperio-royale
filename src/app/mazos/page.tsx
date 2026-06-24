"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TrendingUp, Copy, Recycle, Trophy, Star } from "lucide-react";
import DeckDialog from "@/components/DeckDialog";
import Link from "next/link";

interface Card {
  name: string;
  image: string;
}

interface Deck {
  id: number;
  name: string;
  creator: string;
  cups: number;
  stats: {
    rating: number;
    usagePercent: number;
    usageCount: number;
    winsPercent: number;
    winsCount: number;
    lossesPercent: number;
    lossesCount: number;
  };
  avgElixir: string;
  cardCycle: number;
  cards: Card[];
  strategy: string;
  linkCopy: string;
}

const decks: Deck[] = [
  {
    id: 1,
    name: "EvoMortar Cart HeroGobs Bait",
    creator: "Hush",
    cups: 15030,
    stats:{
      rating:61,
      usagePercent:1.1,
      usageCount:9356,
      winsPercent:55.6,
      winsCount:5205,
      lossesPercent:44.3,
      lossesCount:4145
    },
    avgElixir: "3.5",
    cardCycle: 10.0,
    cards: [
      { name: "Skelly Barrel", image: "https://www.deckshop.pro/img/card_evo/SkellyBarrel.png" },
      { name: "Gobs", image: "https://www.deckshop.pro/img/card_hero/Gobs.png" },
      { name: "Mortar", image: "https://www.deckshop.pro/img/card_evo/Mortar.png" },
      { name: "Cannon Cart", image: "https://www.deckshop.pro/img/c/CannonCart.png" },
      { name: "Fireball", image: "https://www.deckshop.pro/img/c/Fireball.png" },
      { name: "Minions", image: "https://www.deckshop.pro/img/c/Minions.png" },
      { name: "Rascals", image: "https://www.deckshop.pro/img/c/Rascals.png" },
      { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/c/BarbBarrel.png" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante.",
    linkCopy:"https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=26000056;26000002;27000002;26000054;28000000;26000005;26000053;28000015&l=Royals&tt=159000000"
  },
  {
    id: 2,
    name: "RHogs EvoRR FM Zappies",
    creator:"Maxiato",
    cups: 15030,
    stats:{
      rating:59,
      usagePercent:0.3,
      usageCount:2525,
      winsPercent:56.0,
      winsCount:1413,
      lossesPercent:44.0,
      lossesCount:1110
    },
    avgElixir: "3.8",
    cardCycle: 10.0,
    cards: [
      { name: "Goblin Cage", image: "https://www.deckshop.pro/img/card_evo/GoblinCage.png" },
      { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/card_hero/BarbBarrel.png" },
      { name: "Royal Recruits", image: "https://www.deckshop.pro/img/card_evo/RoyalRecruits.png" },
      { name: "Royal Hogs", image: "https://www.deckshop.pro/img/c/RoyalHogs.png" },
      { name: "Flying Machine", image: "https://www.deckshop.pro/img/c/FlyingMachine.png" },
      { name: "Zappies", image: "https://www.deckshop.pro/img/c/Zappies.png" },
      { name: "Arrows", image: "https://www.deckshop.pro/img/c/Arrows.png" },
      { name: "Electro Spirit", image: "https://www.deckshop.pro/img/c/ElectroSpirit.png" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante.",
    linkCopy:"https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=27000012;28000015;26000047;26000059;26000057;26000052;28000001;26000084&l=Royals&tt=159000000"
  },
  {
    id: 3,
    name: "GS Evo Ram HeroWiz MW",
    creator: "",
    cups:15028,
    stats:{
      rating:58,
      usagePercent:0.2,
      usageCount:2090,
      winsPercent:55.8,
      winsCount:1166,
      lossesPercent:44.1,
      lossesCount:922
    },
    avgElixir: "3.9",
    cardCycle: 12.0,
    cards: [
      { name: "Ram", image: "https://www.deckshop.pro/img/card_evo/Ram.png" },
      { name: "Wizard", image: "https://www.deckshop.pro/img/card_hero/Wiz.png" },
      { name: "Ghost", image: "https://www.deckshop.pro/img/card_evo/Ghost.png" },
      { name: "Giant Skeleton", image: "https://www.deckshop.pro/img/c/GiantSkelly.png" },
      { name: "Mother Witch", image: "https://www.deckshop.pro/img/c/MotherWitch.png" },
      { name: "Vines", image: "https://www.deckshop.pro/img/c/Vines.png" },
      { name: "Zappies", image: "https://www.deckshop.pro/img/c/Zappies.png" },
      { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/c/BarbBarrel.png" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante.",
    linkCopy:"https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=26000036;26000017;26000050;26000020;26000083;28000026;26000052;28000015&l=Royals&tt=159000000"
  },
  {
    id: 4,
    name: "Pekka Bandit EWiz EvoGhost",
    creator: "TORNATORA",
    cups:15030,
    stats:{
      rating:57,
      usagePercent:0.5,
      usageCount:4149,
      winsPercent:55.0,
      winsCount:2281,
      lossesPercent:45.0,
      lossesCount:1866
    },
    avgElixir: "3.9",
    cardCycle: 12.0,
    cards: [
      { name: "Ram", image: "https://www.deckshop.pro/img/card_evo/Ram.png" },
      { name: "Magic Archer", image: "https://www.deckshop.pro/img/card_hero/MagicArcher.png" },
      { name: "Ghost", image: "https://www.deckshop.pro/img/card_evo/Ghost.png" },
      { name: "PEKKA", image: "https://www.deckshop.pro/img/c/PEKKA.png" },
      { name: "Fireball", image: "https://www.deckshop.pro/img/c/Fireball.png" },
      { name: "eWiz", image: "https://www.deckshop.pro/img/c/eWiz.png" },
      { name: "Bandit", image: "https://www.deckshop.pro/img/c/Bandit.png" },
      { name: "Zap", image: "https://www.deckshop.pro/img/c/Zap.png" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante.",
    linkCopy:"https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=26000036;26000062;26000050;26000004;28000000;26000042;26000046;28000008&l=Royals&tt=159000000"
  },
  {
    id: 5,
    name: "EvoRG FishBoy Hunter 3.0 Cycle",
    creator: "MiRnAv:)",
    cups:15030,
    stats:{
      rating:57,
      usagePercent:0.7,
      usageCount:4149,
      winsPercent:54.4,
      winsCount:2281,
      lossesPercent:45.3,
      lossesCount:1866
    },
    avgElixir: "3.0",
    cardCycle: 12.0,
    cards: [
      { name: "RG", image: "https://www.deckshop.pro/img/card_evo/RG.png" },
      { name: "Barbarian Barrel", image: "https://www.deckshop.pro/img/card_hero/BarbBarrel.png" },
      { name: "Ghost", image: "https://www.deckshop.pro/img/card_evo/Ghost.png" },
      { name: "Hunter", image: "https://www.deckshop.pro/img/c/Hunter.png" },
      { name: "Fisherman", image: "https://www.deckshop.pro/img/c/Fisherman.png" },
      { name: "Fireball", image: "https://www.deckshop.pro/img/c/Fireball.png" },
      { name: "Skellies", image: "https://www.deckshop.pro/img/c/Skellies.png" },
      { name: "Electro Spirit", image: "https://www.deckshop.pro/img/c/ElectroSpirit.png" }
    ],
    strategy: "Este es uno de los mazos más icónicos de Clash Royale. La estrategia principal es usar el Barril de duendes como condición de victoria mientras defiendes con la Torre Infernal y tropas baratas. Usa el Cohete para eliminar torres enemigas y tropas de alto valor. La Princesa y los Duendes con lanza aplican presión constante.",
    linkCopy:"https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=26000024;28000015;26000050;26000044;26000061;28000000;26000010;26000084&l=Royals&tt=159000000"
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

        {/* <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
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
        </div> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {decks.map((deck) => (
            <div
              key={deck.id}
              className="bg-[#0d1425] rounded-xl p-5 hover:bg-[#111829] transition-all group"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className=" text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <img src="https://clashroyale.wiki/wp-content/uploads/2016/03/Elixir.png" alt="elixir" className="w-3 h-3" />
                  {deck.avgElixir} Elixir
                </div>
                <div className="flex items-center gap-1 text-white text-sm font-bold">
                  <Recycle className="w-4 h-4" />
                  Ciclo de Cartas: {deck.cardCycle}.0
                </div>
              </div>

              {/* Deck Name */}
              <h3 className="text-xl font-black text-white mb-1">{deck.name}</h3>
              <p className="text-gray-400 text-sm">Creado por: <span className="text-white font-semibold">{deck.creator}</span></p>
              <p className="flex items-center gap-1 text-white text-sm font-bold mb-4"><Trophy className="w-4 h-4 text-yellow-400" /> {deck.cups}</p>

              {/* Cards Grid */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {deck.cards.map((card, index) => (
                  <div
                    key={index}
                    className=" flex flex-col items-center justify-center aspect-square hover:bg-[#222b40] transition-colors"
                  >
                    <img src={card.image} alt={card.name} className="h-26 mb-1" />
                    {/* <span className="text-white text-[10px] font-bold text-center leading-tight">{card.name}</span> */}
                  </div>
                ))}
              </div>

              {/* Stats Rating, Usage, wins and losses */}
              <div className="flex items-center justify-between">
                <span className="text-white text-sm font-bold">Rating</span>
                <span className="text-white text-sm font-bold">Usos</span>
                <span className="text-white text-sm font-bold">Victorias</span>
                <span className="text-white text-sm font-bold">Derrotas</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <span className="text-white text-sm font-bold">{deck.stats.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-white text-sm font-bold">{deck.stats.usagePercent}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span className="text-white text-sm font-bold">{deck.stats.winsPercent}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-red-400" />
                  <span className="text-white text-sm font-bold">{deck.stats.lossesPercent}%</span>
                </div>
              </div>
              <div className="border-t border-gray-800 my-2"></div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-bold">{deck.stats.usageCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-bold">{deck.stats.winsCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white text-sm font-bold">{deck.stats.lossesCount}</span>
                </div>
              </div>
              

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4">
                {/* <button
                  onClick={() => setSelectedDeck(deck)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-all"
                >
                  Ver Detalles
                </button> */}
                <Link                   className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-1.5"
 href={`${deck.linkCopy}`}>
                <button
                  // onClick={async () => {
                  //   const deckCode = `DECK_${deck.id}_${deck.name.replace(/\s+/g, '_').toUpperCase()}`;
                  //   try {
                  //     await navigator.clipboard.writeText(deckCode);
                  //     alert("✅ ¡Código copiado!");
                  //   } catch (err) {
                  //     alert("❌ Error al copiar");
                  //   }
                  // }}
                  className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2.5 rounded-lg text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copiar
                </button></Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      
      {/* {selectedDeck && (
        <DeckDialog
          deck={selectedDeck}
          onClose={() => setSelectedDeck(null)}
        />
      )} */}
    </div>
  );
}
