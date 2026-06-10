"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, Clock, ChevronRight, Target, Lightbulb } from "lucide-react";

interface Guide {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  duration: string;
  stepsCount: number;
  keyPoints: string[];
  tips: string[];
  createdAt: string;
}

const guidesFallback: Guide[] = [
  {
    id: "1",
    title: "Cómo defender en Clash Royale como un profesional",
    description: "Aprende las técnicas avanzadas de defensa que usan los mejores jugadores del mundo. Desde el uso eficiente del elixir hasta el posicionamiento perfecto de tropas.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    difficulty: "Avanzado",
    duration: "8 min",
    stepsCount: 5,
    keyPoints: ["Posicionamiento estratégico", "Gestión de elixir", "Timing perfecto"],
    tips: ["Practica en desafíos", "Observa replays de pros"],
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    title: "Gestión de elixir: La clave del éxito",
    description: "Domina el recurso más importante del juego. Aprende cuándo invertir, cuándo defender y cómo mantener ventaja de elixir sobre tu oponente.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    difficulty: "Intermedio",
    duration: "6 min",
    stepsCount: 4,
    keyPoints: ["Conteo de elixir", "Ventaja de elixir", "Ciclo eficiente"],
    tips: ["No gastes todo tu elixir", "Observa el elixir del oponente"],
    createdAt: new Date().toISOString()
  },
  {
    id: "3",
    title: "Contraataques efectivos: Timing perfecto",
    description: "Aprende a identificar el momento exacto para contraatacar. Convierte las defensas exitosas en ataques devastadores que tu oponente no podrá detener.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    difficulty: "Avanzado",
    duration: "7 min",
    stepsCount: 4,
    keyPoints: ["Timing de contraataque", "Ventaja de elixir", "Presión dual"],
    tips: ["Contraataca cuando el oponente esté bajo de elixir", "Usa tropas sobrevivientes"],
    createdAt: new Date().toISOString()
  },
  {
    id: "4",
    title: "Construcción de mazos: Guía completa",
    description: "Crea mazos balanceados y efectivos. Entiende la importancia de las sinergias, curva de elixir y condiciones de victoria para dominar cualquier meta.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    difficulty: "Intermedio",
    duration: "10 min",
    stepsCount: 6,
    keyPoints: ["Sinergia de cartas", "Curva de elixir", "Condición de victoria"],
    tips: ["Balancea tu mazo", "Incluye hechizos"],
    createdAt: new Date().toISOString()
  },
  {
    id: "5",
    title: "Lectura del oponente: Anticipa sus jugadas",
    description: "Desarrolla la habilidad de predecir las cartas de tu oponente. Aprende a identificar patrones y tomar decisiones basadas en información incompleta.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    difficulty: "Avanzado",
    duration: "9 min",
    stepsCount: 5,
    keyPoints: ["Identificar patrones", "Predecir jugadas", "Adaptación rápida"],
    tips: ["Observa el ciclo del oponente", "Anota sus cartas"],
    createdAt: new Date().toISOString()
  },
  {
    id: "6",
    title: "Posicionamiento de tropas: Maximiza tu defensa",
    description: "El posicionamiento correcto puede hacer que una defensa débil sea impenetrable. Aprende dónde colocar cada tropa para obtener el máximo valor.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    difficulty: "Intermedio",
    duration: "5 min",
    stepsCount: 3,
    keyPoints: ["Tiles críticos", "Rango de torres", "Kiting efectivo"],
    tips: ["Practica posicionamientos", "Usa el centro"],
    createdAt: new Date().toISOString()
  },
  {
    id: "7",
    title: "Presión dual: Ataca en ambos carriles",
    description: "Aprende a dividir la atención de tu oponente atacando en ambos carriles. Esta técnica avanzada es devastadora cuando se ejecuta correctamente.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    difficulty: "Avanzado",
    duration: "6 min",
    stepsCount: 4,
    keyPoints: ["Timing correcto", "Gestión de elixir", "Presión constante"],
    tips: ["Ataca cuando tengas ventaja", "Usa tropas baratas"],
    createdAt: new Date().toISOString()
  },
  {
    id: "8",
    title: "Ciclo de cartas: Domina el tempo del juego",
    description: "Entiende cómo funciona el ciclo de cartas y úsalo a tu favor. Aprende a manipular tu mazo para tener siempre las cartas que necesitas.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    difficulty: "Intermedio",
    duration: "7 min",
    stepsCount: 5,
    keyPoints: ["Ciclo rápido", "Cartas clave", "Planificación"],
    tips: ["Usa cartas baratas para ciclar", "Memoriza tu orden"],
    createdAt: new Date().toISOString()
  },
  {
    id: "9",
    title: "Hechizos predictivos: Adelántate a tu rival",
    description: "Los hechizos predictivos pueden cambiar el curso de una batalla. Aprende cuándo arriesgar y cuándo esperar para obtener el máximo valor.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    difficulty: "Avanzado",
    duration: "5 min",
    stepsCount: 3,
    keyPoints: ["Lectura del oponente", "Timing perfecto", "Riesgo calculado"],
    tips: ["Observa patrones", "No abuses de esta técnica"],
    createdAt: new Date().toISOString()
  }
];

export default function GuiasPage() {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("TODAS LAS GUÍAS");
  const [selectedGuide, setSelectedGuide] = useState<Guide | null>(null);
  
  useEffect(() => {
    async function fetchGuides() {
      try {
        const response = await fetch('/api/guides');
        if (response.ok) {
          const data = await response.json();
          // Parse JSON strings to arrays
          const parsedGuides = data.map((guide: any) => ({
            ...guide,
            keyPoints: JSON.parse(guide.keyPoints),
            tips: JSON.parse(guide.tips),
          }));
          setGuides(parsedGuides);
        }
      } catch (error) {
        console.error('Error fetching guides:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchGuides();
  }, []);

  const filters = ["TODAS LAS GUÍAS", "PRINCIPIANTES", "INTERMEDIO", "AVANZADO"];

  const filteredGuides = selectedFilter === "TODAS LAS GUÍAS"
    ? guides
    : guides.filter(guide => {
        if (selectedFilter === "PRINCIPIANTES") return guide.difficulty === "Principiante";
        if (selectedFilter === "INTERMEDIO") return guide.difficulty === "Intermedio";
        if (selectedFilter === "AVANZADO") return guide.difficulty === "Avanzado";
        return true;
      });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Principiante":
        return "text-green-400 border-green-500 bg-green-600/20";
      case "Intermedio":
        return "text-yellow-400 border-yellow-500 bg-yellow-600/20";
      case "Avanzado":
        return "text-red-400 border-red-500 bg-red-600/20";
      default:
        return "text-blue-400 border-blue-500 bg-blue-600/20";
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-16">
        <div className="mb-6 sm:mb-8">
          <p className="text-blue-400 font-bold text-xs sm:text-sm mb-2 uppercase tracking-wider">APRENDE Y MEJORA</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-3 sm:mb-4">ESTRATEGIA Y DINÁMICAS</h1>
          <p className="text-gray-400 font-semibold text-sm sm:text-base">
            Guías detalladas para mejorar tu juego. Desde lo básico hasta estrategias avanzadas que usan los profesionales.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 sm:px-5 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all ${
                selectedFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-blue-950/30 text-gray-400 hover:bg-blue-950/50 hover:text-white border border-blue-900"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="text-gray-400 mt-4">Cargando guías...</p>
          </div>
        ) : filteredGuides.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">No hay guías disponibles en esta categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {filteredGuides.map((guide) => (
              <div
                key={guide.id}
                onClick={() => setSelectedGuide(guide)}
                className="bg-blue-950/20 border border-blue-900 rounded-lg overflow-hidden group hover:shadow-lg hover:shadow-blue-500/30 transition-all cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <span className={`inline-block border text-xs font-bold px-2.5 py-1 rounded uppercase ${getDifficultyColor(guide.difficulty)}`}>
                      {guide.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-xl font-black text-white mb-1 group-hover:text-yellow-400 transition-colors line-clamp-2">
                      {guide.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-gray-300">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {guide.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen size={12} />
                        {guide.stepsCount} pasos
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 flex gap-4">
                  {/* Conceptos Clave - Lado Izquierdo */}
                  {guide.keyPoints && guide.keyPoints.length > 0 && (
                    <div className="flex-1">
                      <h4 className="text-blue-400 font-bold text-xs mb-3 uppercase flex items-center gap-1.5">
                        <Target className="w-3.5 h-3.5" />
                        Conceptos Clave de {guide.difficulty}
                      </h4>
                      <ul className="space-y-2">
                        {guide.keyPoints.slice(0, 4).map((point, idx) => (
                          <li key={idx} className="text-gray-300 text-xs flex items-start gap-2">
                            <span className="text-blue-400 font-bold text-sm flex-shrink-0">{idx + 1}</span>
                            <span className="line-clamp-2 leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Consejos - Cuadro Derecho */}
                  {guide.tips && guide.tips.length > 0 && (
                    <div className="w-64 bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border border-yellow-600/50 rounded-lg p-3">
                      <h4 className="text-yellow-400 font-bold text-xs mb-2 uppercase flex items-center gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5" />
                        Consejos que puedes tomar
                      </h4>
                      <ul className="space-y-2">
                        {guide.tips.slice(0, 4).map((tip, idx) => (
                          <li key={idx} className="text-gray-200 text-xs flex items-start gap-2 leading-relaxed">
                            <span className="text-yellow-400 flex-shrink-0">•</span>
                            <span className="line-clamp-2">{tip}</span>
                          </li>
                        ))}
                      </ul>
                      {guide.tips.length > 4 && (
                        <button className="text-yellow-400 text-xs font-bold mt-2 hover:text-yellow-300 transition-colors flex items-center gap-1">
                          <span>Ver Más</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal para ver guía completa */}
        {selectedGuide && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedGuide(null)}
          >
            <div 
              className="bg-[#0a0f1a] border border-blue-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={selectedGuide.image}
                  alt={selectedGuide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1a] to-transparent"></div>
                <button
                  onClick={() => setSelectedGuide(null)}
                  className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-all"
                >
                  ✕
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`inline-block border text-xs font-bold px-3 py-1.5 rounded uppercase ${getDifficultyColor(selectedGuide.difficulty)}`}>
                    {selectedGuide.difficulty}
                  </span>
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    <Clock size={14} />
                    {selectedGuide.duration}
                  </span>
                </div>
                <h2 className="text-3xl font-black text-white mb-6">{selectedGuide.title}</h2>
                <p className="text-gray-400 mb-6">{selectedGuide.description}</p>
                
                {/* Conceptos Clave Completos */}
                {selectedGuide.keyPoints && selectedGuide.keyPoints.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-blue-400 font-bold text-lg mb-3 uppercase flex items-center gap-2">
                      <Target className="w-5 h-5" />
                      Conceptos Clave
                    </h3>
                    <ul className="space-y-3">
                      {selectedGuide.keyPoints.map((point, idx) => (
                        <li key={idx} className="text-gray-300 flex items-start gap-3 bg-blue-950/20 border border-blue-800 rounded-lg p-3">
                          <span className="text-blue-400 font-bold text-lg">{idx + 1}.</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Consejos Completos */}
                {selectedGuide.tips && selectedGuide.tips.length > 0 && (
                  <div>
                    <h3 className="text-yellow-400 font-bold text-lg mb-3 uppercase flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      Consejos que Puedes Tomar
                    </h3>
                    <ul className="space-y-3">
                      {selectedGuide.tips.map((tip, idx) => (
                        <li key={idx} className="text-gray-300 flex items-start gap-3 bg-yellow-950/20 border border-yellow-800 rounded-lg p-3">
                          <span className="text-yellow-400 text-xl">💡</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
