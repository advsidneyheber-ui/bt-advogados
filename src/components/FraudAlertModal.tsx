"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function FraudAlertModal() {
  const [open, setOpen] = useState(false);

  // Exibe o popup automaticamente ao carregar a página
  useEffect(() => {
    setOpen(true);
  }, []);

  const handleClose = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Fundo escuro translúcido */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[9998]"
            onClick={handleClose}
          />

          {/* Modal centralizado */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 150, damping: 18 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                       z-[9999] w-[90%] max-w-lg rounded-2xl border border-neutral-700/60 
                       bg-neutral-900/90 p-8 text-neutral-100 shadow-2xl backdrop-blur-md"
          >
            {/* Botão de fechar */}
            <button
              onClick={handleClose}
              className="absolute right-4 top-4 text-neutral-300 hover:text-white hover:bg-neutral-700/40 rounded-lg p-1 transition"
              aria-label="Fechar alerta"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Logo centralizado */}
            <div className="flex justify-center mb-4">
              <div className="relative w-40 h-auto">
                <Image
                  src="/images/logo3dd.png"
                  alt="Logo Bertogna Takehisa Advogados"
                  width={160}
                  height={60}
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Título em vermelho carmesim */}
            <h2
              className="text-center text-2xl font-bold mb-4"
              style={{ color: "#dc143c", letterSpacing: "1px" }}
            >
              ALERTA DE FRAUDE
            </h2>

            {/* Texto principal */}
            <p className="text-sm leading-relaxed text-neutral-200/90 text-center">
              Alertamos para as tentativas de <strong>fraude</strong> utilizando
              indevidamente o nome do nosso escritório e de seus profissionais,
              solicitando pagamentos por <em>PIX</em> ou envio de documentos.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-neutral-200/90 text-center">
              Em caso de dúvida, entre em contato pelos nossos canais abaixo.
            </p>

            {/* Botões */}
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-600 bg-neutral-100 px-4 py-2 text-sm font-semibold text-neutral-900 transition hover:bg-white"
              >
                Ver canais oficiais
              </Link>
              <button
                onClick={handleClose}
                className="inline-flex items-center justify-center rounded-xl border border-neutral-700/70 bg-neutral-800/80 px-4 py-2 text-sm font-medium text-neutral-100 hover:bg-neutral-800"
              >
                Entendi
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
