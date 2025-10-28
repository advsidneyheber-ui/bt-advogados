"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type AreaAtuacao = {
  id: string;
  label: string;
  icon: string;
  descricao: string;
};

const AREAS_DE_ATUACAO: AreaAtuacao[] = [
  {
    id: "trabalhista",
    label: "Direito do Trabalho",
    icon: "icone-trabalhista.png",
    descricao: `
      <p class="mb-4 text-justify">
        Nossa atuação nessa área é pautada pela excelência técnica e comprometimento com resultados concretos.
        Tem por objeto regular as normas que disciplinam as relações de trabalho,
        determinar os seus sujeitos e as organizações destinadas à proteção desse trabalho
        em sua estrutura e atividade.
      </p>
      <ul class="list-disc list-inside space-y-1 pl-2">
        <li>Ações Trabalhistas</li>
        <li>Reconhecimento de Vínculo Empregatício</li>
        <li>Acidente de Trabalho</li>
        <li>Indenização por Danos Morais</li>
        <li>Rescisão Indireta</li>
        <li>Readequação de Função</li>
        <li>Equiparação Salarial</li>
        <li>FGTS e Verbas Rescisórias</li>
        <li>Horas Extras</li>
        <li>Assédio Moral e Sexual</li>
        <li>Assessoria para Empresas</li>
      </ul>
    `,
  },
  {
    id: "previdenciario",
    label: "Direito Previdenciário",
    icon: "icone-previdenciario.png",
    descricao: `
      <p class="mb-4 text-justify">
        O Direito Previdenciário regula a seguridade social, protegendo o cidadão em situações de incapacidade,
        idade avançada e outras contingências sociais. Nossa atuação busca garantir que os direitos dos segurados
        sejam respeitados e que os benefícios sejam concedidos de forma justa.
      </p>
      <ul class="list-disc list-inside space-y-1 pl-2">
        <li>Aposentadorias</li>
        <li>Auxílio Doença</li>
        <li>Revisões de Benefícios</li>
        <li>Pensão por Morte</li>
        <li>Auxílio Reclusão</li>
        <li>BPC/LOAS</li>
      </ul>
    `,
  },
  {
    id: "consumidor",
    label: "Direito do Consumidor",
    icon: "icone-consumidor.png",
    descricao: `
      <p class="mb-4 text-justify">
        O Direito do Consumidor assegura a proteção contra práticas abusivas nas relações de consumo.
        Atuamos na defesa de consumidores e na orientação preventiva de empresas.
      </p>
      <ul class="list-disc list-inside space-y-1 pl-2">
        <li>Indenizações por Danos</li>
        <li>Negativação Indevida</li>
        <li>Propaganda Enganosa</li>
        <li>Planos de Saúde e Contratos Bancários</li>
        <li>Má Prestação de Serviços</li>
      </ul>
    `,
  },
  {
    id: "civil",
    label: "Direito Civil",
    icon: "icone-civil.png",
    descricao: `
      <p class="mb-4 text-justify">
        O Direito Civil trata dos direitos e obrigações de ordem privada, abrangendo
        contratos, responsabilidade civil e indenizações. Oferecemos assessoria completa
        na defesa e garantia dos interesses de pessoas físicas e jurídicas.
      </p>
      <ul class="list-disc list-inside space-y-1 pl-2">
        <li>Indenizações</li>
        <li>Responsabilidade Civil</li>
        <li>Ações de Cobrança e Execução</li>
        <li>Contratos e Obrigações</li>
      </ul>
    `,
  },
  {
    id: "familia",
    label: "Direito da Família",
    icon: "icone-familia.png",
    descricao: `
      <p class="mb-4 text-justify">
        O Direito da Família regula as relações familiares, patrimoniais e sucessórias.
        Atuamos com sensibilidade e técnica em questões que envolvem divórcio, guarda,
        inventário e planejamento sucessório.
      </p>
      <ul class="list-disc list-inside space-y-1 pl-2">
        <li>Divórcio</li>
        <li>Guarda e Pensão</li>
        <li>Inventário e Testamento</li>
        <li>Reconhecimento de Paternidade</li>
        <li>Planejamento Sucessório</li>
      </ul>
    `,
  },
];

const DESCRICOES: { [key: string]: string } = AREAS_DE_ATUACAO.reduce((acc, area) => {
  acc[area.id] = area.descricao;
  return acc;
}, {} as { [key: string]: string });

export default function Areas() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [popup, setPopup] = useState<string | null>(null);

  const handleContactClick = () => {
    if (typeof window !== "undefined") window.location.href = "/contato";
  };

  return (
    <main className="relative w-full min-h-screen flex flex-col items-center justify-start bg-gray-900 overflow-hidden text-white">
      {/* Fundo */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/images/pessoas-trabalhando2.png"
          alt="Equipe trabalhando - fundo institucional"
          fill
          className="object-cover brightness-[0.6]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/70" />
      </div>

      {/* Cabeçalho */}
      <header className="fixed top-0 left-0 w-full flex justify-between items-start p-6 sm:p-8 z-40">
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

        <button
          className="z-50 p-2 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar Menu" : "Abrir Menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-lateral"
        >
          <div className={`w-8 h-1 bg-white mb-1.5 rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`} />
          <div className={`w-8 h-1 bg-white mb-1.5 rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-8 h-1 bg-white rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
        </button>
      </header>

      {/* Menu lateral */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="menu-lateral"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-0 right-0 w-64 h-full 
                      bg-gradient-to-l from-[#2e2e2e]/95 via-[#1f3b57]/70 to-transparent
                      backdrop-blur-sm text-white z-50 flex flex-col items-center justify-center shadow-2xl"
          >
            <ul className="flex flex-col space-y-6 font-[Cambria] text-lg text-center">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Início</Link></li>
              <li><Link href="/apresentacao" className="hover:text-blue-400 transition-colors">Apresentação</Link></li>
              <li><Link href="/areas" className="hover:text-blue-400 transition-colors">Áreas de Atuação</Link></li>
              <li><Link href="/equipe" className="hover:text-blue-400 transition-colors">Profissionais</Link></li>
              <li><Link href="/contato" className="hover:text-blue-400 transition-colors">Contato</Link></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Conteúdo principal */}
      <section className="relative z-10 w-full max-w-7xl px-6 pt-36 pb-20 flex flex-col items-center text-center">
        <h1 className="text-4xl font-semibold font-[Cambria] mb-6">Áreas de Atuação</h1>
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-12 rounded-full"></div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 justify-items-center"
        >
          {AREAS_DE_ATUACAO.map(({ id, label, icon }) => (
            <motion.div
              key={id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setPopup(id)}
              className="flex flex-col items-center text-center max-w-[160px] cursor-pointer"
            >
              <div className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 shadow-lg mb-3">
                <Image
                  src={`/images/${icon}`}
                  alt={label}
                  width={48}
                  height={48}
                  className="object-contain w-12 h-12"
                />
              </div>
              <p className="font-[Cambria] text-xl font-semibold">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Popup */}
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-[60]"
            onClick={() => setPopup(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-gray-900/95 p-8 sm:p-10 rounded-2xl shadow-2xl max-w-lg w-full text-gray-100 font-[Cambria] my-10 max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setPopup(null)}
                className="absolute top-4 right-5 text-gray-400 text-3xl font-light hover:text-white transition"
                aria-label="Fechar"
              >
                &times;
              </button>
              <h2 className="text-3xl font-bold mb-4 text-center text-blue-300">
                {AREAS_DE_ATUACAO.find((a) => a.id === popup)?.label}
              </h2>
              <div className="h-0.5 bg-gray-700 w-2/3 mx-auto mb-6"></div>
              <div
                className="text-justify text-base leading-relaxed mb-8"
                dangerouslySetInnerHTML={{ __html: DESCRICOES[popup] }}
              />
              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleContactClick}
                  className="bg-blue-900 text-white px-8 py-3 rounded-xl hover:bg-blue-800 transition"
                >
                  Converse agora com um advogado especializado
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rodapé */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="w-full text-center py-6 mt-20 border-t border-white/30 bg-black/20 backdrop-blur-sm"
      >
        <div className="flex justify-center items-center space-x-2">
          <span className="text-lg text-white">⚖️</span>
          <p className="text-sm text-white font-medium">
            Bertogna Takehisa Advogados © 2025 – Todos os direitos reservados
          </p>
        </div>
      </motion.footer>
    </main>
  );
}
