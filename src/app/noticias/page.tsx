"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, ChevronRight } from "lucide-react";
import NewsDialog from "@/components/NewsDialog";
import AdSense from "@/components/AdSense";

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

const newsArticlesFallback: NewsArticle[] = [
  {
    id: "1",
    title: "Temporada 56: Choque de leyendas",
    description: "Nuevas cartas, evolución del Bárbaro y espectaculares recompensas de temporada en el Pase Royale. ¡Prepárate para llevar tu estrategia a otro nivel!",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    created_at: "2025-10-15",
    duration: "4 min",
    category: "IMPORTANTE",
    content: "La nueva temporada de Clash Royale trae emocionantes novedades. La evolución del Bárbaro cambia radicalmente la defensa terrestre, haciendo que sea más difícil romper las líneas enemigas.\n\nEntre las mejoras, el Bárbaro evolucionado cuenta con más vida y daño, además de una habilidad especial que le permite resistir hechizos de área.\n\nAdemás, el Pase Royale ofrece recompensas exclusivas que incluyen emotes, cofres especiales y oro adicional para mejorar tus cartas favoritas."
  },
  {
    id: "2",
    title: "Análisis profundo: Evolución del Bárbaro salvaje",
    description: "La evolución del Bárbaro cambia radicalmente la defensa terrestre. Conoce sus estadísticas completas, ciclos de evolución y mejores mazos.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    created_at: "2025-10-14",
    duration: "5 min",
    category: "ACTUALIZACIONES",
    content: "El Bárbaro evolucionado representa un cambio significativo en el meta actual. Con estadísticas mejoradas y una nueva mecánica de juego, esta carta se convierte en una pieza fundamental para cualquier mazo defensivo.\n\nLas estadísticas muestran un incremento del 30% en puntos de vida y 25% en daño por segundo. Su habilidad especial le permite ignorar el primer hechizo de área que reciba.\n\nLos mejores mazos para aprovechar esta evolución incluyen combinaciones con el Gigante, Montapuercos y Globo Bombastico."
  },
  {
    id: "3",
    title: "Elixir Espectral: Así funciona el nuevo hechizo de área",
    description: "El nuevo hechizo de área trae cambios significativos al juego. Conoce sus estadísticas, efectos y mejores usos.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    created_at: "2025-10-13",
    duration: "3 min",
    category: "NUEVA CARTA",
    content: "El Elixir Espectral es el nuevo hechizo que revoluciona las batallas. Con un costo de 3 de elixir, este hechizo crea una zona que ralentiza a las tropas enemigas y reduce su daño.\n\nPerfecto para contrarrestar ataques masivos y ganar tiempo para preparar tu defensa. Su radio de acción es similar al del Veneno, pero con efectos únicos.\n\nCombínalo con tropas de alto daño para maximizar su efectividad y controlar el ritmo de la batalla."
  },
  {
    id: "4",
    title: "Guía completa: Domina el meta actual con estos mazos",
    description: "Descubre los mazos más efectivos de la temporada actual y aprende a jugarlos como un profesional.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb503ed9a6.jpeg",
    created_at: "2025-10-12",
    duration: "6 min",
    category: "ACTUALIZACIONES",
    content: "El meta actual favorece a los mazos de ciclo rápido y control. Los mazos más exitosos combinan cartas de bajo costo con condiciones de victoria versátiles.\n\nEntre los arquetipos dominantes encontramos: Montapuercos 2.6, Logbait, y Golem Beatdown. Cada uno requiere un estilo de juego diferente y ofrece ventajas únicas.\n\nAprende a identificar el mazo de tu oponente en los primeros segundos y adapta tu estrategia en consecuencia."
  },
  {
    id: "5",
    title: "Evento especial: Desafío de la Torre Infernal",
    description: "Participa en el nuevo desafío y gana recompensas exclusivas. Solo los mejores llegarán a 12 victorias.",
    image: "https://purewall.fr/wp-content/uploads/2025/10/Gemini_Generated_Image_k3pkklk3pkklk3pk-543532.webp",
    created_at: "2025-10-11",
    duration: "4 min",
    category: "IMPORTANTE",
    content: "El Desafío de la Torre Infernal está aquí. Este evento especial ofrece recompensas únicas para quienes logren 12 victorias sin perder más de 3 veces.\n\nLas recompensas incluyen cofres legendarios, oro, y una carta exclusiva del evento. El desafío estará disponible durante 3 días.\n\nPrepara tu mejor mazo y demuestra tus habilidades contra jugadores de todo el mundo."
  },
  {
    id: "6",
    title: "Balance de cartas: Cambios importantes en esta actualización",
    description: "Supercell ajusta el balance de múltiples cartas. Conoce qué cartas fueron mejoradas y cuáles debilitadas.",
    image: "https://objetos-xlk.estaticos-marca.com/uploads/2025/12/02/692eb57767c27.jpeg",
    created_at: "2025-10-10",
    duration: "5 min",
    category: "ACTUALIZACIONES",
    content: "La última actualización trae cambios significativos al balance del juego. El Megacaballero recibe un nerf en su daño de caída, mientras que el Mago Eléctrico obtiene un buff en su velocidad de ataque.\n\nEstos cambios buscan equilibrar el meta y ofrecer más variedad en los mazos competitivos. Otras cartas afectadas incluyen el Verdugo, Pescador y Ballesta X.\n\nAdapta tus mazos a estos cambios para mantener tu ventaja competitiva."
  }
];

export default function NoticiasPage() {
  const [selectedCategory, setSelectedCategory] = useState("VER TODAS");
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(newsArticlesFallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        console.log('🔍 Fetching news from database...');
        const response = await fetch('/api/news');
        
        if (!response.ok) {
          console.error('❌ Error fetching news:', response.statusText);
          return;
        }

        const data = await response.json();
        console.log('✅ News fetched:', data);
        console.log('📊 Total news:', data?.length || 0);

        if (data && data.length > 0) {
          setNewsArticles(data as NewsArticle[]);
        } else {
          console.warn('⚠️ No news found in database, using fallback data');
        }
      } catch (error) {
        console.error('💥 Exception:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchNews();
  }, []);

  const categories = ["VER TODAS", ...Array.from(new Set(newsArticles.map((news: NewsArticle) => news.category)))];

  const filteredNews = selectedCategory === "VER TODAS" 
    ? newsArticles 
    : newsArticles.filter((news: NewsArticle) => news.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0a0f1a]">
      <Navbar />
      
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 sm:py-12 md:py-16">
        <div className="mb-6 sm:mb-8">
          <p className="text-blue-400 font-bold text-xs sm:text-sm mb-2 uppercase tracking-wider">MANTENTE INFORMADO</p>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3 sm:mb-4">ARTÍCULOS DE NOTICIAS</h1>
          <p className="text-gray-400 font-semibold">
            Aquí encontrarás las últimas noticias sobre actualizaciones, eventos, nuevas cartas y todo lo que necesitas saber.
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
            <p className="text-gray-400 mt-4">Cargando noticias...</p>
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No hay noticias disponibles en esta categoría.</p>
          </div>
        ) : (
          <>
            <p className="text-gray-400 text-sm mb-4">
              Mostrando {filteredNews.length} {filteredNews.length === 1 ? 'noticia' : 'noticias'}
            </p>
            
            {/* Ad before news grid */}
            <div className="mb-6">
              <AdSense 
                adSlot="1234567893" 
                adFormat="horizontal"
                className="my-4"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredNews.map((news) => (
            <div
              key={news.id}
              onClick={() => setSelectedNews(news)}
              className="bg-blue-950/20 border border-blue-900 rounded-lg overflow-hidden group hover:shadow-lg hover:shadow-blue-500/30 transition-all cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-6">
                <div className="w-full sm:w-48 h-48 sm:h-32 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col grow">
                  <div className="mb-2">
                    <span className="inline-block bg-blue-600/30 border border-blue-500 text-blue-300 text-xs font-bold px-2 py-1 rounded uppercase">
                      {news.category}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-2 text-xs">
                    <span className="text-gray-400 font-bold flex items-center gap-1">
                      <Calendar size={12} className="text-blue-400" />
                      <span className="hidden sm:inline">{new Date(news.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      <span className="sm:hidden">{new Date(news.created_at).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</span>
                    </span>
                    <span className="text-gray-400 font-bold flex items-center gap-1">
                      <Clock size={12} className="text-blue-400" />
                      {news.duration}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                    {news.description}
                  </p>
                  <div className="mt-auto flex items-center text-blue-400 font-bold text-sm group-hover:text-yellow-400 transition-colors">
                    <span>LEER MÁS</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            </div>
          ))}
            </div>
          </>
        )}
      </div>

      <Footer />
      
      {selectedNews && (
        <NewsDialog
          news={selectedNews}
          onClose={() => setSelectedNews(null)}
        />
      )}
    </div>
  );
}
