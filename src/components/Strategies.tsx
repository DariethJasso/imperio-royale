"use client";

import { ChevronRight, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Guide {
  id: string;
  title: string;
  description: string;
  image: string;
  difficulty: string;
  duration: string;
}

export const Strategies = () => {
    const [guides, setGuides] = useState<Guide[]>([]);

    useEffect(() => {
        async function fetchGuides() {
            try {
                const response = await fetch('/api/guides');
                if (response.ok) {
                    const data = await response.json();
                    const parsedGuides = data.map((guide: any) => ({
                        ...guide,
                        keyPoints: JSON.parse(guide.keyPoints),
                        tips: JSON.parse(guide.tips),
                    }));
                    setGuides(parsedGuides.slice(-2).reverse());
                }
            } catch (error) {
                console.error('Error fetching guides:', error);
            }
        }
        fetchGuides();
    }, []);
    return (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 gap-4">
                <div>
                    <h2 className="text-sm sm:text-base font-bold text-blue-400 uppercase tracking-wider">Mejora tus Habilidades</h2>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white">Guías y Estrategias</h2>
                </div>
                <Link href="/guias" className="text-blue-400 hover:text-blue-300 flex items-center gap-1 text-sm sm:text-base font-bold transition-colors">
                    Ver todas las guías <ChevronRight className="w-4 h-4" />
                </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                {guides.length > 0 ? guides.map((guide) => (
                    <Link 
                        key={guide.id} 
                        href="/guias"
                        className="grid grid-cols-1 sm:grid-cols-3 bg-gray-800/50 hover:bg-gray-800/70 rounded-xl overflow-hidden transition-all group"
                    >
                        <img 
                            src={guide.image} 
                            alt={guide.title} 
                            className="w-full h-48 sm:h-full object-cover"
                        />
                        <div className="col-span-1 sm:col-span-2 p-4 sm:p-6">
                            <div className="flex flex-wrap gap-2 mb-3">
                                <div className="bg-emerald-900/50 border border-emerald-700 text-emerald-400 font-semibold rounded-lg px-2 py-1">
                                    <span className="text-xs uppercase">{guide.difficulty}</span>
                                </div>
                                <span className="flex items-center gap-1 text-gray-400 text-sm">
                                    <Clock className="w-4 h-4" /> {guide.duration} de lectura
                                </span>
                            </div>
                            <h3 className="text-white text-base sm:text-lg font-bold mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                                {guide.title}
                            </h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2 sm:line-clamp-3">
                                {guide.description}
                            </p>
                            <div className="text-blue-400 text-sm font-bold hover:underline flex items-center gap-1">
                                Estudiar Guía <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </Link>
                )) : (
                    <div className="col-span-2 text-center py-12 text-gray-400">
                        <p>Cargando guías...</p>
                    </div>
                )}
            </div>
        </div>
    );
};