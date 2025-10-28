"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Smartphone } from "lucide-react";

export default function Contato() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    assunto: "",
    mensagem: "",
  });
  const [statusType, setStatusType] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusType("loading");
    setStatusMsg("Enviando sua mensagem...");

    try {
      const res = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatusType("success");
        setStatusMsg("Mensagem enviada com sucesso. Em breve entraremos em contato.");
        setForm({ nome: "", email: "", telefone: "", assunto: "", mensagem: "" });
      } else {
        setStatusType("error");
        setStatusMsg("Ocorreu um erro ao enviar. Tente novamente em instantes.");
      }
    } catch {
      setStatusType("error");
      setStatusMsg("Não foi possível enviar. Verifique sua conexão e tente novamente.");
    }
  };

  const inputBase =
    "mt-1 w-full bg-transparent border-b border-gray-400 focus:border-gray-800 outline-none py-2 text-sm transition-colors placeholder:text-gray-500 focus:ring-0";

  return (
    <main
      className="relative w-full min-h-screen overflow-hidden text-gray-800 bg-cover bg-center"
      style={{ background: "linear-gradient(135deg, #eae9e6 0%, #f7f6f4 100%)" }}
    >
      {/* Overlay ao abrir o menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Botão do menu */}
      <button
        className="absolute top-8 right-10 z-50 p-5 focus:outline-none"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Fechar Menu" : "Abrir Menu"}
      >
        <div
          className={`w-8 h-1 bg-black rounded transition-all duration-300 ${
            menuOpen ? "rotate-45 translate-y-[6px]" : "mb-1.5"
          }`}
        ></div>
        <div
          className={`w-8 h-1 bg-black rounded transition-all duration-300 ${
            menuOpen ? "opacity-0" : "mb-1.5"
          }`}
        ></div>
        <div
          className={`w-8 h-1 bg-black rounded transition-all duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
          }`}
        ></div>
      </button>

      {/* Menu lateral */}
      <AnimatePresence>
        {menuOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-64 
                       bg-gradient-to-l from-gray-900/95 via-gray-700/80 to-transparent 
                       shadow-xl text-white z-50 p-8 flex flex-col justify-center space-y-6 
                       font-[Cambria] text-lg text-center"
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
                className="relative inline-block pb-1 transition-colors hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Logo */}
      <div className="absolute top-8 left-10 z-10">
        <Image
          src="/images/logopb.png"
          alt="Logo Bertogna Takehisa Advogados"
          width={180}
          height={75}
          priority
          unoptimized
        />
      </div>

      {/* Conteúdo principal */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex h-full min-h-screen flex-col lg:flex-row lg:items-start lg:justify-between px-8 sm:px-12 lg:px-16 pt-[14rem] lg:pt-[15rem] gap-12"
      >
        {/* Bloco esquerdo: informações */}
        <div className="lg:w-[40%] text-gray-900 leading-relaxed font-[Cambria]">
          <h2 className="text-3xl font-semibold mb-3 text-gray-900">
            Entre em Contato Conosco
          </h2>
          <p className="text-sm text-gray-700 max-w-prose">
            Estamos à disposição para esclarecer dúvidas e oferecer orientações
            personalizadas. Envie sua mensagem e nossa equipe retornará o contato
            o mais breve possível.
          </p>

          <div className="mt-10 grid gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Onde Estamos
              </h3>
              <div className="flex items-start gap-3 text-sm text-gray-700">
                <MapPin className="mt-0.5 h-5 w-5" aria-hidden />
                <div>
                  <p>Rua dos Jacarandás, 383</p>
                  <p>Jardim São Paulo – Americana (SP)</p>
                  <p>CEP: 13.468-050</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Fale Conosco
              </h3>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <Phone className="h-5 w-5" aria-hidden />
                <span>(19) 3462-3781</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700 mt-2">
                <Smartphone className="h-5 w-5" aria-hidden />
                <span>(19) 9.9206-8951</span>
              </div>
            </div>
          </div>

      {/* Frase institucional sem quebra de linha */}
<p className="mt-10 text-sm text-gray-600 border-t border-gray-300/40 pt-4 leading-relaxed whitespace-nowrap">
  O Escritório Bertogna Takehisa é regularmente inscrito na OAB/SP nº 23.245 e no CNPJ nº 28.422.537/0001-69.
</p>
        </div>

        {/* Divisória vertical */}
        <div className="hidden lg:block w-px bg-gradient-to-b from-gray-300/70 via-gray-200/40 to-transparent" />

        {/* Formulário */}
        <form
          onSubmit={handleSubmit}
          aria-describedby="statusMsg"
          className="lg:w-[420px] w-full bg-white/95 rounded-2xl border border-gray-200 
                     shadow-[0_10px_35px_rgba(0,0,0,0.10)] p-6 sm:p-7"
        >
          <h3 className="text-2xl font-[Cambria] text-gray-900 mb-6">
            Formulário de Contato
          </h3>

          {["nome", "email", "telefone", "assunto"].map((field) => (
            <label key={field} className="block mb-4">
              <span className="text-gray-700 capitalize">
                {field === "nome"
                  ? "Nome completo*"
                  : field === "email"
                  ? "E-mail*"
                  : field === "telefone"
                  ? "Telefone com DDD*"
                  : "Assunto*"}
              </span>
              <input
                id={field}
                type={field === "email" ? "email" : "text"}
                name={field}
                value={form[field as keyof typeof form]}
                onChange={handleChange}
                required
                className={inputBase}
              />
            </label>
          ))}

          <label className="block mb-6">
            <span className="text-gray-700">Mensagem*</span>
            <textarea
              id="mensagem"
              name="mensagem"
              value={form.mensagem}
              onChange={handleChange}
              required
              placeholder="Como podemos ajudá-lo(a)?"
              className={`${inputBase} h-24 resize-none`}
            />
          </label>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={statusType === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 
                       text-white py-2.5 rounded-md text-sm font-medium transition-colors 
                       disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {statusType === "loading" && (
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  className="opacity-75"
                  d="M4 12a8 8 0 018-8"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
            )}
            {statusType === "loading" ? "Enviando..." : "Enviar"}
          </motion.button>

          <AnimatePresence>
            {statusType !== "idle" && (
              <motion.p
                id="statusMsg"
                aria-live="polite"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className={`mt-3 text-center text-sm ${
                  statusType === "success"
                    ? "text-emerald-600"
                    : statusType === "error"
                    ? "text-red-600"
                    : "text-gray-600"
                }`}
              >
                {statusMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </motion.section>

      {/* Rodapé */}
      <footer className="w-full text-center py-4 mt-10 text-sm text-gray-600 border-t border-gray-300/50 bg-white/70 backdrop-blur-md">
        <p>
          © {new Date().getFullYear()} Bertogna Takehisa Advogados — Todos os
          direitos reservados.
        </p>
      </footer>
    </main>
  );
}
