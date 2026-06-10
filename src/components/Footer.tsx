import { FaDiscord,FaTwitter,FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="max-w-[1400px] mx-auto px-4 sm:px-8 md:px-16 py-8 sm:py-12 md:py-16">
            <div className="flex flex-col gap-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                    <div className="flex flex-col gap-3 sm:gap-4">
                        <h3 className="font-bold text-white text-base sm:text-lg">IMPERIO ROYALE</h3>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">Tu centro de noticias, estrategias, mazos y guías de Clash Royale. Optimizado para todo tipo de jugadores y centro de entrenamiento hasta las ligas competitivas globales.</p>
                        <div className="flex gap-3 text-blue-400">
                            <FaDiscord className="w-5 h-5 hover:text-yellow-400 transition-colors cursor-pointer" />
                            <FaTwitter className="w-5 h-5 hover:text-yellow-400 transition-colors cursor-pointer" />
                            <FaYoutube className="w-5 h-5 hover:text-yellow-400 transition-colors cursor-pointer" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold mb-3 text-white text-sm sm:text-base">CONTENIDO</h3>
                        <ul className="flex flex-col gap-2 text-xs sm:text-sm text-gray-400">
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Últimas Noticias</li>
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Cambios de balance</li>
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Mazos Populares</li>
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Guías y Estrategias</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-3 text-white text-sm sm:text-base">HERRAMIENTAS</h3>
                        <ul className="flex flex-col gap-2 text-xs sm:text-sm text-gray-400">
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Creador de mazos</li>
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Calculadora de elixir</li>
                            <li className="hover:text-yellow-400 transition-colors cursor-pointer">Simulador de batallas</li>
                        </ul>
                    </div>
                    <div className="flex flex-col gap-3 sm:gap-4">
                        <h3 className="font-bold text-white text-sm sm:text-base">UNIRSE AL GREMIO</h3>
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">Suscríbete para recibir las últimas noticias y actualizaciones de Clash Royale y recompensas al interactuar dentro del sitio.</p>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input 
                                className="flex-1 px-3 py-2 bg-gray-900/80 border border-gray-700 rounded-lg text-white text-sm placeholder:text-gray-500 focus:border-blue-500 focus:outline-none" 
                                type="email" 
                                placeholder="Correo electrónico" 
                            />
                            <button className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg text-sm transition-colors whitespace-nowrap">
                                UNIRME
                            </button>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8">
                    <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">© 2026 Imperio Royale. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}