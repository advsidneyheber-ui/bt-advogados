"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Equipe() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
      className="relative min-h-screen flex flex-col items-center text-white px-6 py-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/fundo.png')" }}
    >
      {/* Logo */}
      <div className="absolute top-6 left-10 z-10">
        <Image
          src="/images/logo3dd.png"
          alt="Logo Bertogna Takehisa Advogados"
          width={180}
          height={75}
          priority
          unoptimized
        />
      </div>

      {/* Ícone de menu */}
      <button
        className="absolute top-8 right-10 z-20 cursor-pointer space-y-1 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Fechar Menu" : "Abrir Menu"}
        aria-expanded={menuOpen}
        aria-controls="menu-lateral"
      >
        <div
          className={`w-8 h-1 bg-white rounded transition-all duration-300 ${
            menuOpen ? "rotate-45 translate-y-2.5" : ""
          }`}
        ></div>
        <div
          className={`w-8 h-1 bg-white rounded transition-all duration-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        ></div>
        <div
          className={`w-8 h-1 bg-white rounded transition-all duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-2.5" : ""
          }`}
        ></div>
      </button>

      {/* Menu lateral */}
      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            id="menu-lateral"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-60 bg-gradient-to-l 
                       from-[#2e2e2e]/95 via-[#1f3b57]/75 to-transparent 
                       backdrop-blur-md shadow-lg text-white z-30 p-6 
                       flex flex-col justify-center space-y-8 text-center"
          >
            {[
              { href: "/", label: "Início" },
              { href: "/apresentacao", label: "Apresentação" },
              { href: "/areas", label: "Áreas de Atuação" },
              { href: "/equipe", label: "Profissionais" },
              { href: "/contato", label: "Contato" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-[Cambria] text-[17px] hover:text-blue-400 active:text-blue-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ====== TÍTULO PRINCIPAL ====== */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mt-28 mb-16"
      >
        <h1 className="text-4xl font-semibold text-white tracking-wide font-[Cambria]">
          Nossa Equipe
        </h1>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-3 rounded-full"></div>
        <p className="text-white mt-4 max-w-2xl mx-auto font-[Cambria] leading-relaxed">
          Conheça os advogados do escritório, dedicados a oferecer soluções
          jurídicas com excelência, ética e comprometimento.
        </p>
      </motion.div>

      {/* ====== GISELA ====== */}
      <section className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-10 mb-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 text-justify font-[Cambria]"
        >
          <h2 className="text-3xl font-semibold mb-2">Gisela Bertogna Takehisa</h2>
          <p className="text-lg mb-4 font-medium">OAB/SP 243.473</p>
          <p className="mb-4 leading-relaxed">
            Graduada em Direito pela Universidade Metodista de Piracicaba (UNIMEP) e
            com MBA em Direito e Processo do Trabalho e Previdenciário pela
            Faculdade Legale.
          </p>
          <p className="mb-4 leading-relaxed">
            Atua com enfoque no Direito Previdenciário, oferecendo consultoria e
            acompanhamento jurídico em matérias relacionadas à proteção social e
            aos direitos dos segurados.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <div className="shadow-xl rounded-xl overflow-hidden border-4 border-white bg-white/10 hover:shadow-2xl transition duration-500 hover:scale-105">
            <Image
              src="/images/gisela.png"
              alt="Dra. Gisela Bertogna Takehisa"
              width={420}
              height={560}
              className="object-cover w-[420px] h-[560px]"
              unoptimized
            />
          </div>
        </motion.div>
      </section>

      {/* ====== SIDNEY ====== */}
      <section className="max-w-6xl w-full flex flex-col md:flex-row-reverse items-center gap-10">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 text-justify font-[Cambria]"
        >
          <h2 className="text-3xl font-semibold mb-2">
            Sidney Heber Eschevani Takehisa
          </h2>
          <p className="text-lg mb-4 font-medium">OAB/SP 328.652</p>
          <p className="mb-4 leading-relaxed">
            Graduado em Direito pela Universidade de Ribeirão Preto (UNAERP),
            pós-graduado em Direito e Processo do Trabalho pela Faculdade Damásio de
            Jesus e com MBA em Direito e Processo do Trabalho e Previdenciário pela
            Faculdade Legale.
          </p>
          <p className="mb-4 leading-relaxed">
            Atua com ênfase nas áreas trabalhista e civil, com experiência em
            consultoria preventiva, contencioso e gestão de riscos jurídicos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <div className="shadow-xl rounded-xl overflow-hidden border-4 border-white bg-white/10 hover:shadow-2xl transition duration-500 hover:scale-105">
            <Image
              src="/images/sidney.png"
              alt="Dr. Sidney Heber Eschevani Takehisa"
              width={420}
              height={560}
              className="object-cover w-[420px] h-[560px]"
              unoptimized
            />
          </div>
        </motion.div>
      </section>

      {/* ====== RODAPÉ ====== */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="w-full text-center py-6 mt-20 border-t border-white/40 bg-black/30 backdrop-blur-sm"
      >
        <div className="flex justify-center items-center space-x-2">
          <span className="text-lg">⚖️</span>
          <p className="text-sm font-medium">
            Bertogna Takehisa Advogados © 2025 – Todos os direitos reservados
          </p>
        </div>
      </motion.footer>
    </main>
  );
}
