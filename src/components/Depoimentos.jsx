import TituloSecao from "./TituloSecao";
import CardDepoimento from "./CardDepoimento";

const depoimentos = [
  {
    texto:
      "O acompanhamento do Rogério permitiu que eu pudesse enxergar novos horizontes para minha empresa, influenciando em um fluxo de caixa mais saudável e expansão comercial do negócio.",
    nome: "Christiano",
    cargo: "Dono da Mega Academia",
  },
  {
    texto:
      "O Rogério me ajudou a separar as contas pessoais e empresariais sem que eu precisasse misturar os dois, além de ajudar a encontrar formas legais de economizar com as minhas obrigações fiscais.",
    nome: "Marcos",
    cargo: "Dono da Gift Store",
  },
];

const Depoimentos = () => {
  return (
    <section
      id="depoimentos"
      className="overflow-x-hidden bg-linear-90 from-verde-secundario to-verde-primario flex flex-col py-10 px-6 sm:px-12.5 md:p-15 lg:px-20 gap-8.75 sm:gap-11.25"
    >
      <TituloSecao
        variante="escuro"
        subtitulo="Veja alguns depoimentos de clientes satisfeitos."
      >
        Quem contrata, confia!
      </TituloSecao>
      <ul className="grid w-full grid-cols-1 gap-6.25 mx-auto md:grid-cols-2 lg:w-3/4 lg:max-w-225">
        {depoimentos.map((depoimento, indice) => (
          <CardDepoimento
            key={depoimento.nome}
            texto={depoimento.texto}
            nome={depoimento.nome}
            cargo={depoimento.cargo}
            lado={indice % 2 === 0 ? "esquerda" : "direita"}
          />
        ))}
      </ul>
    </section>
  );
};

export default Depoimentos;
