"use client";

import { X, Calendar, Clock } from "lucide-react";
import { useEffect } from "react";
import AdSense from "./AdSense";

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

interface NewsDialogProps {
  news: NewsArticle;
  onClose: () => void;
}

export default function NewsDialog({ news, onClose }: NewsDialogProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#0d1117] border border-blue-900 rounded-lg overflow-hidden max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Fixed Header: Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-blue-950/50 hover:bg-blue-950 border border-blue-800 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Fixed Header: Image */}
        <div className="relative h-48 sm:h-56 md:h-64 shrink-0 overflow-hidden">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/50 to-transparent"></div>
          <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6">
            <span className="inline-block bg-blue-600 text-white text-xs font-bold px-2.5 py-1 sm:px-3 sm:py-1.5 rounded uppercase">
              {news.category}
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3 sm:mb-4">{news.title}</h2>
          
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-6 text-xs sm:text-sm">
            <span className="text-gray-400 font-bold flex items-center gap-1.5">
              <Calendar size={16} className="text-blue-400" />
              {new Date(news.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="text-gray-400 font-bold flex items-center gap-1.5">
              <Clock size={16} className="text-blue-400" />
              {news.duration} de lectura
            </span>
          </div>

          <div 
            className="quill-content prose prose-invert max-w-none"
            style={{ 
              whiteSpace: 'normal',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
              width: '100%'
            }}
            dangerouslySetInnerHTML={{ __html: news.content }}
          />

          {/* Ad after article content */}
          <div className="mt-8 pt-8 border-t border-blue-900">
            <AdSense 
              adSlot="1234567894" 
              adFormat="rectangle"
              className="my-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
