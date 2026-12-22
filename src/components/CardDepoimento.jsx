import EntradaLateral from "./EntradaLateral";
import { Star } from "lucide-react";

const CardDepoimento = ({ texto, nome, cargo, lado }) => {
  return (
    <EntradaLateral lado={lado} className="rounded-xl bg-branco p-7.5">
      <figure className="flex h-full flex-col gap-6.25">
        <div className="flex flex-col gap-3.75 sm:gap-5 md:gap-3.75 lg:gap-5">
          <div
            role="img"
            aria-label="Avaliação: 5 de 5 estrelas"
            className="flex gap-3"
          >
            {Array.from({ length: 5 }).map((_, indice) => (
              <Star
                key={indice}
                aria-hidden="true"
                className="size-5.5 sm:size-6.25 md:size-5 lg:size-6.25 fill-current text-estrela"
              />
            ))}
          </div>

          <blockquote>
            <p className="italic font-medium text-texto/80 text-sm sm:text-[0.9375rem] md:text-sm lg:text-base">
              “{texto}”
            </p>
          </blockquote>
        </div>

        <figcaption>
          <p className="font-bold text-texto text-sm sm:text-base md:text-[0.9375rem] lg:text-base">
            {nome}
          </p>
          <p className="font-medium text-texto text-[0.8125rem] sm:text-[0.9375rem] md:text-sm">
            {cargo}
          </p>
        </figcaption>
      </figure>
    </EntradaLateral>
  );
};

export default CardDepoimento;
