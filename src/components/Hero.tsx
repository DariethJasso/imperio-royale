"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronRight, Flame, Sword } from "lucide-react";

interface NewsItem {
  id: string;
  tag: string;
  title: string;
  titleHighlight?: string;
  titleAccent?: string;
  description: string;
  image: string;
  primaryButton: string;
  secondaryButton: string;
  category?: string;
  featured?: boolean;
}

const defaultFeaturedNews: NewsItem[] = [
  {
    id: "1",
    tag: "NOTICIAS DESTACADAS",
    title: "TEMPORADA 56:",
    titleHighlight: "CHOQUE DE",
    titleAccent: "LEYENDAS",
    description:
      "Nuevas cartas, evolución del Bárbaro y espectaculares recompensas de temporada en el Pase Royale. ¡Prepárate para llevar tu estrategia al siguiente nivel!",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    primaryButton: "VER NOVEDADES",
    secondaryButton: "EXPLORAR MAZOS",
  },
  {
    id: "2",
    tag: "NOTICIAS DESTACADAS",
    title: "NUEVO EVENTO:",
    titleHighlight: "DESAFÍO",
    titleAccent: "ÉPICO",
    description:
      "Participa en el evento especial de esta semana con recompensas exclusivas. ¡Demuestra tus habilidades y consigue premios únicos!",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    primaryButton: "UNIRSE AHORA",
    secondaryButton: "VER PREMIOS",
  },
  {
    id: "3",
    tag: "NOTICIAS DESTACADAS",
    title: "ACTUALIZACIÓN:",
    titleHighlight: "BALANCE DE",
    titleAccent: "CARTAS",
    description:
      "Importantes cambios en el balance de cartas. Descubre qué cartas han sido mejoradas y cuáles ajustadas para una experiencia de juego más equilibrada.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    primaryButton: "VER CAMBIOS",
    secondaryButton: "MAZOS META",
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [featuredNews, setFeaturedNews] = useState<NewsItem[]>(defaultFeaturedNews);

  useEffect(() => {
    async function fetchFeaturedNews() {
      try {
        const response = await fetch('/api/news');
        if (response.ok) {
          const allNews = await response.json();
          const featured = allNews
            .filter((news: any) => news.featured)
            .map((news: any) => ({
              id: news.id,
              tag: news.category || "NOTICIAS DESTACADAS",
              title: news.title,
              description: news.description,
              image: news.image,
              primaryButton: "LEER MÁS",
              secondaryButton: "VER NOTICIAS",
            }));
          
          if (featured.length > 0) {
            setFeaturedNews(featured);
          }
        }
      } catch (error) {
        console.error('Error fetching featured news:', error);
      }
    }

    fetchFeaturedNews();
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setCurrentIndex((prev) => (prev + 1) % featuredNews.length);
    }
  }, [progress]);

  const currentNews = featuredNews[currentIndex];

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  return (
    <section className="relative w-full h-[750px] bg-linear-to-br from-[#1a2332] via-[#2a3f5f] to-[#1a2332] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      <div className="absolute inset-0 bg-linear-to-r from-[#0d1117]/95 via-[#0d1117]/60 to-transparent"></div>

      <div className="absolute inset-0">
        <img 
        src={currentNews.image} 
        alt="Hero" 
        className="absolute right-0 top-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-linear-to-t from-[#0d1117]/95 via-[#0d1117]/60 to-transparent"></div>
      </div>

      <div className="relative max-w-[1400px] mx-auto px-8 h-full flex flex-col justify-center">
        <div className="max-w-xl space-y-5 animate-fadeIn">
          <div className="inline-flex items-center gap-2 bg-[#1e3a5f]/40 border border-blue-500/30 rounded-full px-3.5 py-1.5 backdrop-blur-sm">
            <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
            <span className="text-blue-300 text-xs font-bold tracking-widest uppercase">
              {currentNews.tag}
            </span>
          </div>

          <div className="space-y-1">
            <h1 className="text-[56px] leading-[1.1] font-black tracking-tight">
              <div className="text-white">{currentNews.title}</div>
              <div className="text-[#5eb3ff]">{currentNews.titleHighlight}</div>
              <div className="text-transparent bg-clip-text bg-linear-to-r from-[#ffd700] via-[#ffed4e] to-[#ffd700]">
                {currentNews.titleAccent}
              </div>
            </h1>
          </div>

          <p className="text-white font-bold text-[15px] leading-relaxed max-w-lg">
            {currentNews.description}
          </p>

          <div className="flex gap-3 pt-2">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-lg text-sm transition-all">
              <span>{currentNews.primaryButton}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 bg-blue-900/30 hover:bg-blue-900/50 backdrop-blur-sm border border-blue-900 text-white font-bold px-8 py-3.5 rounded-lg text-sm transition-all">
              <Sword className="w-4 h-4 text-blue-300" />
              <span>{currentNews.secondaryButton}</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 left-8 right-8 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-2">
            {featuredNews.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="relative flex-1 h-0.5 bg-white/15 rounded-full overflow-hidden group"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-r from-blue-500 to-blue-400 rounded-full transition-all ${
                    index === currentIndex ? "animate-progress" : ""
                  }`}
                  style={{
                    width: index === currentIndex ? `${progress}%` : index < currentIndex ? "100%" : "0%",
                  }}
                ></div>
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-full transition-colors"></div>
              </button>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
