"use client";

import { useState } from "react";
import { BookOpen, Newspaper, Swords, Trophy, Gift, LogOut, Settings, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import LoginDialog from "./LoginDialog";
import RegisterDialog from "./RegisterDialog";

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(path);
  };

  const getLinkClasses = (path: string) => {
    const baseClasses = "flex items-center gap-1.5 font-semibold text-sm transition-colors";
    if (isActive(path)) {
      return `${baseClasses} text-yellow-400 hover:text-yellow-300 border border-blue-900 bg-blue-950/40 rounded-lg px-4 py-2`;
    }
    return `${baseClasses} text-gray-400 hover:text-white px-4 py-2`;
  };

  return (
    <>
    <nav className="w-full bg-[#0d1117] border-b border-[#1f2937]/50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3">
        <div className="flex items-center justify-between px-2 sm:px-10">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-yellow-500 rounded flex items-center justify-center">
              <span className="text-lg sm:text-xl">👑</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-yellow-400 font-bold text-sm sm:text-base tracking-wide">
                IMPERIO ROYALE
              </span>
              <span className="text-blue-400 text-[9px] sm:text-[10px] font-bold tracking-wider hidden sm:block">
                PORTAL DE LA COMUNIDAD
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className={getLinkClasses("/")}>
              <Trophy className="w-4 h-4" />
              <span>Inicio</span>
            </Link>
            <Link href="/noticias" className={getLinkClasses("/noticias")}>
              <Newspaper className="w-4 h-4" />
              <span>Noticias</span>
            </Link>
            <Link href="/mazos" className={getLinkClasses("/mazos")}>
              <Swords className="w-4 h-4" />
              <span>Mazos</span>
            </Link>
            <Link href="/guias" className={getLinkClasses("/guias")}>
              <BookOpen className="w-4 h-4" />
              <span>Guías</span>
            </Link>
            <Link href="/recompensas" className={getLinkClasses("/recompensas")}>
              <Gift className="w-4 h-4" />
              <span>Recompensas</span>
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                {user.isAdmin && (
                  <Link
                    href="/admin"
                    className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-md text-sm transition-all flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    <span>PANEL</span>
                  </Link>
                )}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-3 bg-blue-950/40 border border-blue-800 rounded-lg px-4 py-2 hover:bg-blue-950/60 transition-all"
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-white font-bold text-sm">{user.username}</span>
                      {user.isAdmin && (
                        <span className="text-yellow-400 text-xs font-bold">ADMIN</span>
                      )}
                    </div>
                  </button>
                  
                  {showUserMenu && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setShowUserMenu(false)}
                      ></div>
                      <div className="absolute right-0 mt-2 w-48 bg-[#0d1117] border border-blue-800 rounded-lg shadow-lg overflow-hidden z-20">
                        <button
                          onClick={() => {
                            logout();
                            setShowUserMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 text-white hover:bg-red-600/20 transition-all text-left"
                        >
                          <LogOut className="w-4 h-4 text-red-400" />
                          <span className="font-bold text-sm">SALIR</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-blue-950/40 hover:bg-blue-950/60 border border-blue-800 text-white font-bold px-5 py-2 rounded-md text-sm transition-all"
                >
                  ENTRAR
                </button>
                <button
                  onClick={() => setShowRegister(true)}
                  className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-5 py-2 rounded-md text-sm transition-all shadow-blue-700 shadow-md"
                >
                  REGISTRARSE
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-yellow-400 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-blue-900">
            <div className="flex flex-col gap-2 mt-4">
              <Link 
                href="/" 
                className={getLinkClasses("/")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Trophy className="w-4 h-4" />
                <span>Inicio</span>
              </Link>
              <Link 
                href="/noticias" 
                className={getLinkClasses("/noticias")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Newspaper className="w-4 h-4" />
                <span>Noticias</span>
              </Link>
              <Link 
                href="/mazos" 
                className={getLinkClasses("/mazos")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Swords className="w-4 h-4" />
                <span>Mazos</span>
              </Link>
              <Link 
                href="/guias" 
                className={getLinkClasses("/guias")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <BookOpen className="w-4 h-4" />
                <span>Guías</span>
              </Link>
              <Link 
                href="/recompensas" 
                className={getLinkClasses("/recompensas")}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Gift className="w-4 h-4" />
                <span>Recompensas</span>
              </Link>

              <div className="border-t border-blue-900 mt-2 pt-2">
                {user ? (
                  <>
                    {user.isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-md text-sm transition-all mb-2"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Settings className="w-4 h-4" />
                        <span>PANEL ADMIN</span>
                      </Link>
                    )}
                    <div className="bg-blue-950/40 border border-blue-800 rounded-lg px-4 py-3 mb-2">
                      <div className="text-white font-bold text-sm">{user.username}</div>
                      {user.isAdmin && (
                        <div className="text-yellow-400 text-xs font-bold">ADMIN</div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-md text-sm transition-all"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>CERRAR SESIÓN</span>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setShowLogin(true);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-md text-sm transition-all mb-2"
                    >
                      INICIAR SESIÓN
                    </button>
                    <button
                      onClick={() => {
                        setShowRegister(true);
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-md text-sm transition-all"
                    >
                      REGISTRARSE
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
    {showLogin && <LoginDialog onClose={() => setShowLogin(false)} />}
    {showRegister && <RegisterDialog onClose={() => setShowRegister(false)} />}
    </>
  );
}
