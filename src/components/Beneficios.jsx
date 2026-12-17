import TituloSecao from "./TituloSecao";
import iconeOlhar360 from "../assets/icones/icone-olhar-360.svg";
import iconeContabilidade from "../assets/icones/icone-contabilidade-consultiva.svg";
import iconeFoco from "../assets/icones/icone-foco-futuro.svg";
import iconeAcompanhamento from "../assets/icones/icone-acompanhamento-continuo.svg";
import Botao from "./Botao";

const itens = [
  {
    icone: iconeOlhar360,
    titulo: "Olhar 360°",
    texto:
      "Foco em cada detalhe do seu negócio para encontrarmos possíveis melhorias.",
  },
  {
    icone: iconeContabilidade,
    titulo: "Contabilidade consultiva",
    texto:
      "Contabilidade além do comum, com entrega de soluções e acompanhamento recorrente.",
  },
  {
    icone: iconeFoco,
    titulo: "Foco no seu futuro",
    texto:
      "Planejamento estratégico para que você e sua empresa evoluam juntos.",
  },
  {
    icone: iconeAcompanhamento,
    titulo: "Acompanhamento contínuo",
    texto:
      "Com entregas recorrentes, acompanho tudo de perto e para ajudar ativamente no seu crescimento.",
  },
];

const Beneficios = () => {
  return (
    <section
      id="beneficios"
      className="bg-linear-90 from-verde-secundario to-verde-primario px-6 py-10 sm:px-12.5 md:py-20 md:px-15 lg:py-15 lg:px-20 flex flex-col gap-7.5 sm:gap-8.75 md:gap-11.25"
    >
      <TituloSecao
        variante="escuro"
        subtitulo="Eu ajudo você a entender e melhorar a saúde financeira da empresa."
      >
        Tenha mais controle do seu negócio
      </TituloSecao>
      <ul className="grid w-full grid-cols-1 gap-6.25 md:grid-cols-2 lg:w-3/4 lg:max-w-225 mx-auto">
        {itens.map((item) => (
          <li
            key={item.titulo}
            className="flex flex-col items-center text-center bg-branco py-6.25 px-7.5 rounded-xl gap-3.75"
          >
            <img
              src={item.icone}
              alt=""
              width={70}
              height={70}
              className="size-15 sm:size-17.5"
            />
            <div className="flex flex-col gap-1.5">
              <h3 className="text-texto font-bold text-[0.9375rem] sm:text-base lg:text-lg">
                {item.titulo}
              </h3>
              <p className="text-texto/80 font-medium text-sm sm:text-[0.9375rem] lg:text-base">
                {item.texto}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Botao
        href="https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio."
        variante="claro"
        className="self-center rounded-lg py-4 px-10 font-bold text-base sm:text-[1.0625rem] lg:text-lg"
      >
        Quero uma consultoria
      </Botao>
    </section>
  );
};

export default Beneficios;