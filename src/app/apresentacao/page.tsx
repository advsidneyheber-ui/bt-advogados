"use client";

import { motion } from "framer-motion";
import { useState } from "react";
// O import 'next/image' foi removido e substituído por tags <img> padrão
// para evitar erros de compilação no ambiente.

export default function Apresentacao() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Função auxiliar para fechar o menu ao navegar
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <main className="relative w-full min-h-screen overflow-hidden bg-gray-900">
      
      {/* Fundo com filtro e degradê (Substituindo Next/Image por <img>) */}
      <div className="fixed inset-0 z-0">
        <img
          src="/images/livro.png"
          alt="Imagem de fundo - livro"
          className="w-full h-full absolute object-cover object-center"
          // Adicionando fallback simples em caso de erro no caminho da imagem
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/1920x1080/5a3b25/ffffff?text=Fundo+Livro'; }}
        />
        {/* Camada de escurecimento para contraste */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Logo no canto superior esquerdo (Substituindo Next/Image por <img>) */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-start p-6 sm:p-10 z-40">
        <div className="relative w-36 h-auto sm:w-48">
          <img
            src="/images/logo3dd.png"
            alt="Logo Bertogna Takehisa Advogados"
            className="object-contain w-full h-auto max-h-48"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://placehold.co/180x180/2A363A/ffffff?text=Logo'; }}
          />
        </div>

        {/* Ícone do menu (3 barras) no canto superior direito */}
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

      {/* Tarja do menu lateral (alterada para marrom translúcido com degradê) */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }} // Adicionado exit para fechar corretamente
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed top-0 right-0 w-64 h-full 
                    bg-gradient-to-l from-[#3b2a1a]/85 via-[#5a3b25]/60 to-transparent
                    backdrop-blur-sm text-white z-50 flex flex-col items-center justify-center shadow-2xl"
        >
          {/* Botão de Fechar Menu (REMOVIDO CONFORME SOLICITADO) */}
          
          {/* Menu de navegação: Alterado hover:underline para hover:text-blue-400 (igual à página de Áreas) */}
          <ul className="flex flex-col space-y-6 font-[Cambria] text-lg text-center">
            <li><a href="/" className="hover:text-blue-400 transition-colors" onClick={handleLinkClick}>Início</a></li>
            <li><a href="/apresentacao" className="hover:text-blue-400 transition-colors" onClick={handleLinkClick}>Apresentação</a></li>
            <li><a href="/areas" className="hover:text-blue-400 transition-colors" onClick={handleLinkClick}>Áreas de Atuação</a></li>
            <li><a href="/equipe" className="hover:text-blue-400 transition-colors" onClick={handleLinkClick}>Profissionais</a></li>
            <li><a href="/contato" className="hover:text-blue-400 transition-colors" onClick={handleLinkClick}>Contato</a></li>
          </ul>
        </motion.div>
      )}

      {/* Conteúdo Principal: Texto de Apresentação — CLASSES REVERTIDAS */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute bottom-20 left-10 z-40 max-w-4xl"
      >
        <p className="text-1g md:text-x01 text-white font-[Cambria] leading-relaxed">
          O Escritório Bertogna Takehisa Advogados, estabelecido na cidade de Americana, oferece assessoria jurídica especializada, pautada pela ética, pela responsabilidade e pela atuação personalizada.<p></p><br />
          

          Cada demanda é conduzida com rigor técnico, sensibilidade e compromisso, buscando soluções adequadas às necessidades de cada cliente e às particularidades de cada caso.

          O escritório tem como propósito fortalecer a relação entre cliente e advogado, promovendo uma parceria sustentada na confiança, no diálogo e na transparência.<p></p><br />

          Mais do que representar interesses, dedicamos a construir segurança jurídica e equilíbrio nas decisões, valores que orientam nossa prática e refletem a essência de nossa atuação profissional.
        </p>
      </motion.div>
      
    </main>
  );
}


