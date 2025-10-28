"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Ícone do menu (3 barras) */}
      <div
        className="absolute top-6 right-6 z-50 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div className="w-8 h-1 bg-white mb-1"></div>
        <div className="w-8 h-1 bg-white mb-1"></div>
        <div className="w-8 h-1 bg-white"></div>
      </div>

      {/* Tarja do menu lateral com degradê cinza escuro translúcido */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.5 }}
          className="absolute top-0 right-0 w-64 h-full 
                     bg-gradient-to-l from-gray-800/85 via-gray-700/60 to-transparent
                     backdrop-blur-md text-white z-40 flex flex-col items-center justify-center"
        >
          <ul className="flex flex-col space-y-6 font-[Cambria] text-lg text-white text-center">
            {[
              { href: "/", label: "Início" },
              { href: "/apresentacao", label: "Apresentação" },
              { href: "/areas", label: "Áreas de Atuação" },
              { href: "/equipe", label: "Profissionais" },
              { href: "/contato", label: "Contato" },
            ].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-all duration-500 text-white hover:text-black hover:no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Logo no canto superior esquerdo */}
      <div className="absolute top-6 left-6 z-30">
        <Image
          src="/images/logopb.png"
          alt="Logo Bertogna Takehisa Advogados"
          width={160}
          height={160}
          priority
        />
      </div>
    </>
  );
}
