import iconeRelatorios from "../assets/icones/icone-relatorios.svg";
import iconePlanejamento from "../assets/icones/icone-planejamento.svg";
import iconeConsultor from "../assets/icones/icone-consultor.svg";
import rogerioEscritorio from "../assets/rogerio-escritorio.webp";

const itens = [
  { icone: iconeRelatorios, texto: "Relatórios mensais de resultados" },
  { icone: iconePlanejamento, texto: "Planejamento financeiro completo" },
  { icone: iconeConsultor, texto: "Consultor 100% dedicado a você" },
];

const Servicos = () => {
  return (
    <section
      id="servicos"
      className="px-6 py-10 sm:px-12.5 md:px-20 md:py-15 2xl:p-20 flex flex-col gap-7.5 sm:gap-8.75 md:gap-11.25"
    >
      <div className="flex flex-col text-center gap-2.5">
        <h2 className="font-bold text-[1.375rem] sm:text-[1.75rem] lg:text-[2.25rem]">
          Muito além de um simples{" "}
          <span className="text-verde-primario">serviço contábil</span>
        </h2>
        <p className="font-medium text-[0.9375rem] sm:text-[1rem] lg:text-[1.125rem] text-texto/80">
          Eu vou além da simples entrega de guias de impostos para pagamentos.
        </p>
      </div>
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-center lg:gap-8 items-center max-w-300 w-full mx-auto">
        <img
          src={rogerioEscritorio}
          alt="Rogério Batista sentado à mesa de trabalho, segurando um celular"
          loading="lazy"
          width={1380}
          height={920}
          className="w-full h-auto rounded-xl lg:w-2/5"
        />
        <ul className="divide-y divide-verde-primario/25 w-full lg:w-1/2 lg:content-between lg:self-stretch lg:grid lg:justify-center">
          {itens.map((item) => (
            <li
              key={item.texto}
              className="text-[0.9375rem] sm:text-[1.0625rem] md:text-[1.125rem] font-medium text-verde-secundario flex flex-col lg:flex-row items-center gap-3 sm:gap-5 py-6.25 lg:justify-start lg:px-4 xl:px-10 lg:py-4 xl:py-6.25 first:pt-0 last:pb-0"
            >
              <img src={item.icone} alt="" width={60} height={60} />
              <span className="text-center lg:text-left">{item.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Servicos;
