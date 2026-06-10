"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Gift, Copy, QrCode, ExternalLink, Check, Calendar } from "lucide-react";

interface Reward {
  id: string;
  name: string;
  type: string;
  image: string;
  qrImage?: string;
  manualCode?: string;
  link?: string;
  expirationDate: string;
  isActive: boolean;
}

const rewardsFallback: Reward[] = [
  {
    id: 1,
    title: "Cofre Legendario Gratis",
    description: "Canjea este código para obtener un cofre legendario con cartas épicas y legendarias garantizadas.",
    type: "code",
    value: "LEGEND2024FREE",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    expiryDate: "2024-12-31",
    category: "COFRES"
  },
  {
    id: 2,
    title: "10,000 de Oro",
    description: "Usa este código para recibir 10,000 de oro instantáneamente en tu cuenta.",
    type: "code",
    value: "GOLD10K2024",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    expiryDate: "2024-11-30",
    category: "ORO"
  },
  {
    id: 3,
    title: "Emote Exclusivo Rey Riendo",
    description: "Escanea el código QR para desbloquear el emote exclusivo del Rey Riendo.",
    type: "qr",
    value: "https://link.clashroyale.com/emote/rey-riendo-2024",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    expiryDate: "2024-12-15",
    category: "EMOTES"
  },
  {
    id: 4,
    title: "Gemas Gratis x500",
    description: "Haz clic en el enlace para reclamar 500 gemas gratis en tu cuenta de Clash Royale.",
    type: "link",
    value: "https://link.clashroyale.com/gems/500free",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    expiryDate: "2024-12-20",
    category: "GEMAS"
  },
  {
    id: 5,
    title: "Pase Royale Gratis 1 Mes",
    description: "Código especial para obtener 1 mes de Pase Royale completamente gratis.",
    type: "code",
    value: "ROYALEPASS1M",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    expiryDate: "2024-11-25",
    category: "PASE ROYALE"
  },
  {
    id: 6,
    title: "Cofre Mágico x3",
    description: "Escanea este QR para recibir 3 cofres mágicos directamente en tu cuenta.",
    type: "qr",
    value: "https://link.clashroyale.com/chest/magic-x3",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    expiryDate: "2024-12-10",
    category: "COFRES"
  },
  {
    id: 7,
    title: "Carta Legendaria Aleatoria",
    description: "Usa este enlace para obtener una carta legendaria aleatoria de nivel 9.",
    type: "link",
    value: "https://link.clashroyale.com/card/legendary-random",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    expiryDate: "2024-12-05",
    category: "CARTAS"
  },
  {
    id: 8,
    title: "50,000 de Oro + 100 Gemas",
    description: "Código especial que incluye 50,000 de oro y 100 gemas como bonificación.",
    type: "code",
    value: "MEGA50K100G",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    expiryDate: "2024-12-25",
    category: "COMBO"
  },
  {
    id: 9,
    title: "Torre Exclusiva Temporada 56",
    description: "Escanea el QR para desbloquear la skin exclusiva de torre de la Temporada 56.",
    type: "qr",
    value: "https://link.clashroyale.com/tower/season56",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    expiryDate: "2024-11-30",
    category: "SKINS"
  }
];

export default function RecompensasPage() {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("TODAS");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRewards() {
      try {
        const response = await fetch('/api/rewards');
        if (response.ok) {
          const data = await response.json();
          // Solo mostrar recompensas activas
          const activeRewards = data.filter((r: Reward) => r.isActive);
          setRewards(activeRewards);
        }
      } catch (error) {
        console.error('Error fetching rewards:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRewards();
  }, []);

  const categories = ["TODAS", ...Array.from(new Set(rewards.map(r => r.type)))];

  const filteredRewards = selectedCategory === "TODAS"
    ? rewards
    : rewards.filter(reward => reward.type === selectedCategory);

  const handleCopy = (value: string, id: string) => {
    navigator.clipboard.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "COFRES": "bg-purple-600/20 border-purple-500 text-purple-400",
      "ORO": "bg-yellow-600/20 border-yellow-500 text-yellow-400",
      "GEMAS": "bg-pink-600/20 border-pink-500 text-pink-400",
      "EMOTES": "bg-blue-600/20 border-blue-500 text-blue-400",
      "PASE ROYALE": "bg-orange-600/20 border-orange-500 text-orange-400",
      "CARTAS": "bg-green-600/20 border-green-500 text-green-400",
      "COMBO": "bg-red-600/20 border-red-500 text-red-400",
      "SKINS": "bg-cyan-600/20 border-cyan-500 text-cyan-400"
    };
    return colors[category] || "bg-blue-600/20 border-blue-500 text-blue-400";
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-16">
        <div className="mb-6 sm:mb-8">
          <p className="text-blue-400 font-bold text-xs sm:text-sm mb-2 uppercase tracking-wider flex items-center gap-2">
            <Gift className="w-4 h-4" />
            RECOMPENSAS EXCLUSIVAS
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 sm:mb-4">CÓDIGOS Y RECOMPENSAS</h1>
          <p className="text-gray-400 font-semibold text-sm sm:text-base">
            Canjea códigos, escanea QR o usa enlaces para obtener recompensas gratis en Clash Royale.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 hover:text-white border border-blue-900"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-gray-400 mt-4">Cargando recompensas...</p>
          </div>
        ) : filteredRewards.length === 0 ? (
          <div className="text-center py-20">
            <Gift className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay recompensas disponibles en esta categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredRewards.map((reward) => (
              <div
                key={reward.id}
                className="bg-blue-950/20 border border-blue-900 rounded-lg overflow-hidden hover:shadow-lg hover:shadow-blue-500/30 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <span className={`inline-block border text-xs font-bold px-2.5 py-1 rounded uppercase ${getCategoryColor(reward.type)}`}>
                      {reward.type}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    {reward.manualCode && (
                      <div className="bg-blue-600/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1">
                        <Copy className="w-3 h-3" />
                        CÓDIGO
                      </div>
                    )}
                    {reward.qrImage && (
                      <div className="bg-purple-600/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1">
                        <QrCode className="w-3 h-3" />
                        QR
                      </div>
                    )}
                    {reward.link && !reward.manualCode && !reward.qrImage && (
                      <div className="bg-green-600/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        ENLACE
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{reward.name}</h3>
                  
                  <div className="mb-4 flex items-center gap-2 text-gray-400 text-xs">
                    <Calendar className="w-3 h-3" />
                    <span>Válido hasta: {new Date(reward.expirationDate).toLocaleDateString('es-ES')}</span>
                  </div>

                  {reward.manualCode && (
                    <div className="bg-blue-950/40 border border-blue-800 rounded-lg p-3 mb-3">
                      <div className="flex items-center justify-between">
                        <code className="text-yellow-400 font-bold text-sm">{reward.manualCode}</code>
                        <button
                          onClick={() => handleCopy(reward.manualCode!, reward.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded transition-all"
                        >
                          {copiedId === reward.id ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {reward.qrImage && (
                    <div className="bg-white p-4 rounded-lg mb-3 flex items-center justify-center">
                      <img 
                        src={reward.qrImage} 
                        alt="QR Code" 
                        className="w-32 h-32 object-contain"
                      />
                    </div>
                  )}

                  {reward.link && (
                    <a
                      href={reward.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg text-sm transition-all text-center flex items-center justify-center gap-2 mb-3"
                    >
                      <span>ABRIR ENLACE</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}

                  {reward.manualCode && (
                    <button
                      onClick={() => handleCopy(reward.manualCode!, reward.id)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg text-sm transition-all flex items-center justify-center gap-2"
                    >
                      {copiedId === reward.id ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>¡COPIADO!</span>
                        </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>COPIAR CÓDIGO</span>
                      </>
                    )}
                  </button>
                )}

                {reward.qrImage && !reward.manualCode && (
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg text-sm transition-all flex items-center justify-center gap-2">
                    <QrCode className="w-4 h-4" />
                    <span>ESCANEAR QR</span>
                  </button>
                )}
              </div>
            </div>
          ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
