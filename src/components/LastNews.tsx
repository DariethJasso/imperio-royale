"use client";

import { useState, useEffect } from "react";
import { Calendar, ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import NewsDialog from "./NewsDialog";

interface NewsArticle {
  id: string;
  title: string;
  description: string;
  image: string;
  created_at: string;
  duration: string;
  category: string;
  content: string;
}

const newsFallback: NewsArticle[] = [
  {
    id: "1",
    title: "Temporada 56: Choque de leyendas",
    description: "Nuevas cartas, evolución del Bárbaro y espectaculares recompensas de temporada en el Pase Royale. ¡Prepárate para llevar tu estrategia a otro nivel!",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    created_at: "2025-10-15",
    duration: "4 min",
    category: "IMPORTANTE",
    content: "<p>Contenido de ejemplo</p>"
  },
  {
    id: "2",
    title: "Análisis profundo: Evolución del Bárbaro salvaje",
    description: "La evolución del Bárbaro cambia radicalmente la defensa terrestre. Conoce sus estadísticas completas, ciclos de evolución y mejores mazos.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    created_at: "2025-10-14",
    duration: "5 min",
    category: "ACTUALIZACIONES",
    content: "<p>Contenido de ejemplo</p>"
  },
  {
    id: "3",
    title: "Elixir Espectral: Así funciona el nuevo hechizo de área",
    description: "El nuevo hechizo de área trae cambios significativos al juego. Conoce sus estadísticas, efectos y mejores usos.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    created_at: "2025-10-13",
    duration: "3 min",
    category: "NUEVA CARTA",
    content: "<p>Contenido de ejemplo</p>"
  }
];

export default function LastNews() {
  const [news, setNews] = useState<NewsArticle[]>(newsFallback);
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  useEffect(() => {
    async function fetchLatestNews() {
      try {
        const response = await fetch('/api/news');
        if (response.ok) {
          const allNews = await response.json();
          // Get latest 3 news
          const latest = allNews.slice(0, 3);
          if (latest.length > 0) {
            setNews(latest);
          }
        }
      } catch (error) {
        console.error('Error fetching latest news:', error);
      }
    }

    fetchLatestNews();
  }, []);
  return (
    <div className="bg-blue-950/20 mx-auto px-4 sm:px-8 md:px-16 py-8 sm:py-12 md:py-16">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-sm sm:text-base font-bold text-blue-400">MANTENTE AL DÍA</h2>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">ÚLTIMAS NOTICIAS</h2>
        </div>
        <Link href="/noticias" className="text-blue-400 hover:underline flex items-center gap-1 text-sm sm:text-base">
          Ver todas <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      {/* News */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
        {news.map((newItem) => (
          <div 
            key={newItem.id} 
            onClick={() => setSelectedNews(newItem)}
            className="bg-blue-950/20 border border-blue-900 rounded-lg group hover:shadow-md hover:shadow-blue-500/50 transition-shadow cursor-pointer flex flex-col h-full"
          >
            <div className="mb-4 overflow-hidden rounded-t-lg">
              <img src={newItem.image} alt={newItem.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200" />
            </div>
            <div className="px-6 pb-6 flex flex-col grow">
                <div className="flex items-center gap-4 mb-3">
                <span className="text-gray-400 font-bold text-sm"> 
                  <Calendar className="inline-block mr-1 text-blue-400" size={14} />
                  {new Date(newItem.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span className="text-gray-400 font-bold text-sm">
                  <Clock className="inline-block mr-1 text-blue-400" size={14} />
                  {newItem.duration} de lectura
                </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors cursor-pointer">{newItem.title}</h3>
                <p className="text-gray-400 font-bold text-sm leading-relaxed mb-4 line-clamp-3">{newItem.description}</p>
                <div className="w-full h-px bg-blue-900 mb-4"></div>
                <div className="flex items-center justify-between text-blue-400 font-bold group-hover:text-yellow-400 transition-colors cursor-pointer">
                    <span>Leer artículo</span>
                    <ChevronRight className="h-4 w-4"/>
                </div>
            </div>
          </div>
        ))}
      </div>

      {selectedNews && (
        <NewsDialog
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
        />
      )}
    </div>
  );
}