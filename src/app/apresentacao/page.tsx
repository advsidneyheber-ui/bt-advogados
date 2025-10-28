"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Apresentacao() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fecha o menu ao clicar em um link
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <main className="relative w-full min-h-screen overflow-hidden bg-gray-900">
      {/* Fundo com imagem e filtro */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/livro.png"
          alt="Imagem de fundo - livro"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Logo e menu */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-start p-6 sm:p-10 z-40">
        <div className="relative w-36 h-auto sm:w-48">
          <Image
            src="/images/logo3dd.png"
            alt="Logo Bertogna Takehisa Advogados"
            width={180}
            height={75}
            className="object-contain w-full h-auto max-h-48"
            priority
          />
        </div>

        {/* Ícone do menu */}
        <button
          className="z-50 p-2 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar Menu" : "Abrir Menu"}
        >
          <div className="w-8 h-1 bg-white mb-1.5 transition-all duration-300"></div>
          <div className="w-8 h-1 bg-white mb-1.5 transition-all duration-300"></div>
          <div className="w-8 h-1 bg-white transition-all duration-300"></div>
        </button>
      </header>

      {/* Menu lateral translúcido */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed top-0 right-0 w-64 h-full 
                     bg-gradient-to-l from-[#3b2a1a]/85 via-[#5a3b25]/60 to-transparent
                     backdrop-blur-sm text-white z-50 flex flex-col items-center justify-center shadow-2xl"
        >
          <ul className="flex flex-col space-y-6 font-[Cambria] text-lg text-center">
            <li>
              <Link
                href="/"
                className="hover:text-blue-400 transition-colors"
                onClick={handleLinkClick}
              >
                Início
              </Link>
            </li>
            <li>
              <Link
                href="/apresentacao"
                className="hover:text-blue-400 transition-colors"
                onClick={handleLinkClick}
              >
                Apresentação
              </Link>
            </li>
            <li>
              <Link
                href="/areas"
                className="hover:text-blue-400 transition-colors"
                onClick={handleLinkClick}
              >
                Áreas de Atuação
              </Link>
            </li>
            <li>
              <Link
                href="/equipe"
                className="hover:text-blue-400 transition-colors"
                onClick={handleLinkClick}
              >
                Profissionais
              </Link>
            </li>
            <li>
              <Link
                href="/contato"
                className="hover:text-blue-400 transition-colors"
                onClick={handleLinkClick}
              >
                Contato
              </Link>
            </li>
          </ul>
        </motion.div>
      )}

      {/* Texto principal de apresentação */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute bottom-20 left-10 z-40 max-w-4xl"
      >
        <p className="text-1g md:text-x01 text-white font-[Cambria] leading-relaxed">
              O Escritório Bertogna Takehisa Advogados, estabelecido na cidade de Americana,
          oferece assessoria jurídica especializada, pautada pela ética, pela responsabilidade
          e pela atuação personalizada.<br />
              Cada demanda é conduzida com rigor técnico, sensibilidade e compromisso, buscando
          soluções adequadas às necessidades de cada cliente e às particularidades de cada caso.<br />
              O escritório tem como propósito fortalecer a relação entre cliente e advogado,
          promovendo uma parceria sustentada na confiança, no diálogo e na transparência.<br />
          Mais do que representar interesses, dedicamos a construir segurança jurídica e equilíbrio
          nas decisões, valores que orientam nossa prática e refletem a essência de nossa atuação profissional.
        </p>
      </motion.div>
    </main>
  );
}
