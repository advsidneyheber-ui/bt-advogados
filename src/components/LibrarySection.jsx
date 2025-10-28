"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./LibrarySection.module.css";

const books = [
  {
    title: "Direito Previdenciário",
    description:
      "Atuação completa em aposentadorias, benefícios do INSS, revisões e planejamento previdenciário estratégico.",
  },
  {
    title: "Direito Trabalhista",
    description:
      "Defesa e acompanhamento em reclamações trabalhistas, cálculos, acordos e consultoria preventiva.",
  },
  {
    title: "Direito Civil",
    description:
      "Contratos, responsabilidade civil, indenizações, locações e cobranças judiciais e extrajudiciais.",
  },
  {
    title: "Direito do Consumidor",
    description:
      "Atuação em demandas envolvendo relações de consumo, contratos abusivos e indenizações por danos.",
  },
  {
    title: "Direito de Família",
    description:
      "Ações de divórcio, guarda, pensão alimentícia, inventários e dissolução de união estável.",
  },
];

export default function LibrarySection() {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <div className={styles.container}>
      <div className={styles.library}>
        <Image
          src="/images/biblioteca.png"
          alt="Biblioteca BT Advogados"
          width={700}
          height={500}
          className={styles.image}
        />
        <div className={styles.booksOverlay}>
          {books.map((book, index) => (
            <button
              key={index}
              className={styles.bookButton}
              onClick={() => setSelectedBook(book)}
            >
              {book.title}
            </button>
          ))}
        </div>
      </div>

      {selectedBook && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{selectedBook.title}</h2>
            <p>{selectedBook.description}</p>
            <button onClick={() => setSelectedBook(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}
