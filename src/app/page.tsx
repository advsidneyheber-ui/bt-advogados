"use client";

// Removido import Image from "next/image" para resolver o erro de compilação
import { motion, AnimatePresence } from "framer-motion"; 
import { useState } from "react";
import FraudAlertModal from "@/components/FraudAlertModal"; // ⬅️ apenas esta linha foi adicionada

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Função para lidar com o clique fora do menu para fechar, se necessário.
  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="relative w-full h-screen overflow-hidden">
      
      {/* Foto da fachada com zoom crescente */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.15 }}
        transition={{ duration: 25, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 overflow-hidden"
      >
        <img
          src="/images/fachada-bt.jpg"
          alt="Fachada do escritório Bertogna Takehisa Advogados"
          className="w-full h-full object-cover object-center absolute"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/1920x1080/000/ffffff?text=Fundo+Fachada";
          }}
        />
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>

      {/* Logo fixo no canto superior esquerdo */}
      <div className="absolute top-6 left-6 sm:left-10 z-40">
        <img
          src="/images/logo3dd.png"
          alt="Logo Bertogna Takehisa Advogados"
          style={{ width: "180px", height: "auto" }}
          className="object-contain w-auto h-auto max-w-[180px] sm:max-w-[210px]"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/210x210/2A363A/ffffff?text=Logo";
          }}
        />
      </div>

      {/* Ícone do menu (3 barras) */}
      <button
        className="absolute top-8 right-6 sm:right-10 z-50 cursor-pointer p-2 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Fechar Menu" : "Abrir Menu"}
      >
        <div className="w-8 h-1 bg-white mb-1.5 transition-all duration-300"></div>
        <div className="w-8 h-1 bg-white mb-1.5 transition-all duration-300"></div>
        <div className="w-8 h-1 bg-white transition-all duration-300"></div>
      </button>

      {/* Menu suspenso */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed top-0 right-0 w-64 h-full 
                      bg-gradient-to-l from-blue-950/85 via-blue-900/60 to-transparent 
                      backdrop-blur-md shadow-[inset_0_0_25px_rgba(255,255,255,0.15)]
                      border-l border-white/20 
                      text-white z-50 flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-8 right-8 text-white text-base font-medium opacity-50 hover:opacity-100 transition-opacity p-2"
              onClick={closeMenu}
              aria-label="Fechar Menu Lateral"
            ></button>

            <ul className="flex flex-col space-y-6 font-[Cambria] text-lg text-center">
              <li>
                <a href="/" className="hover:text-blue-400 transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="/apresentacao" className="hover:text-blue-400 transition-colors">
                  Apresentação
                </a>
              </li>
              <li>
                <a href="/areas" className="hover:text-blue-400 transition-colors">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="/equipe" className="hover:text-blue-400 transition-colors">
                  Profissionais
                </a>
              </li>
              <li>
                <a href="/contato" className="hover:text-blue-400 transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Frase principal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute bottom-10 left-6 sm:bottom-24 sm:left-10 z-40"
      >
        <p className="text-xl md:text-3xl max-w-xl leading-snug font-[Cambria] text-white text-shadow-lg">
          Advocacia personalizada, guiada pela confiança e pelo compromisso ético.
        </p>
      </motion.div>

      {/* Popup de alerta de fraude */}
      <FraudAlertModal />
    </main>
  );
}
