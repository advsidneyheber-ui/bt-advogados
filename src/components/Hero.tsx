export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
      <div className="container mx-auto text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Excelência Jurídica com Compromisso Humano
        </h2>
        <p className="text-lg md:text-xl text-gray-200 mb-6">
          Atuamos nas áreas Trabalhista, Cível e Previdenciário com ética e dedicação.
        </p>
        <a
          href="/contato"
          className="bg-white text-blue-800 px-6 py-3 rounded-md font-semibold hover:bg-gray-200 transition"
        >
          Fale Conosco
        </a>
      </div>
    </section>
  );
}
