import { useAparecer } from "../hooks/useAparecer";

const CardBeneficio = ({ icone, titulo, texto, lado }) => {
  const [ref, visivel] = useAparecer();
  const deslocamento =
    lado === "esquerda"
      ? "motion-safe:-translate-x-full"
      : "motion-safe:translate-x-full";

  return (
    <li ref={ref}>
      <div
        className={`flex h-full flex-col items-center gap-3.75 rounded-xl bg-branco px-7.5 py-6.25 text-center motion-safe:transition-all motion-safe:duration-1250 ${
          visivel
            ? "opacity-100 translate-x-0"
            : `motion-safe:opacity-0 ${deslocamento}`
        }`}
      >
        <img
          src={icone}
          alt=""
          width={70}
          height={70}
          className="size-15 sm:size-17.5"
        />
        <div className="flex flex-col gap-1.5">
          <h3 className="text-texto font-bold text-[0.9375rem] sm:text-base lg:text-lg">
            {titulo}
          </h3>
          <p className="text-texto/80 font-medium text-sm sm:text-[0.9375rem] lg:text-base">
            {texto}
          </p>
        </div>
      </div>
    </li>
  );
};

export default CardBeneficio;
