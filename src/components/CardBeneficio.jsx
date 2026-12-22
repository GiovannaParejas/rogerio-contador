import EntradaLateral from "./EntradaLateral";

const CardBeneficio = ({ icone, titulo, texto, lado }) => {
  return (
    <EntradaLateral
      lado={lado}
      className="flex flex-col items-center gap-3.75 rounded-xl bg-branco px-7.5 py-6.25 text-center"
    >
      <img src={icone} alt="" width={70} height={70} className="size-15 sm:size-17.5" />
      <div className="flex flex-col gap-1.5">
        <h3 className="text-texto font-bold text-[0.9375rem] sm:text-base lg:text-lg">
          {titulo}
        </h3>
        <p className="text-texto/80 font-medium text-sm sm:text-[0.9375rem] lg:text-base">
          {texto}
        </p>
      </div>
    </EntradaLateral>
  );
};

export default CardBeneficio;