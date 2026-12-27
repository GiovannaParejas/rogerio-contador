const CardContato = ({ titulo, itens }) => {
  return (
    <div className="rounded-xl bg-branco flex flex-col gap-3 sm:gap-4 p-5 sm:p-7.5">
      <h3 className="text-verde-secundario font-bold text-lg sm:text-[1.375rem]">
        {titulo}
      </h3>

      <ul className="flex flex-col gap-5">
        {itens.map((item) => {
          const externo = item.href.startsWith("http");

          return (
            <li key={item.texto} className="flex items-center gap-5">
              <img
                src={item.icone}
                alt=""
                width={50}
                height={50}
                className="size-10.5 sm:size-12.5"
              />
              <div className="min-w-0">
                <p className="text-texto/80 font-medium text-sm sm:text-[0.9375rem] lg:text-base">
                  {item.rotulo}
                </p>
                <a
                  href={item.href}
                  target={externo ? "_blank" : undefined}
                  rel={externo ? "noopener noreferrer" : undefined}
                  className="text-texto font-bold underline text-sm sm:text-base lg:text-[1.0625rem] wrap-anywhere hover:text-verde-primario transition-colors"
                >
                  {item.texto}
                  {externo && (
                    <span className="sr-only"> (abre em nova aba)</span>
                  )}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CardContato;
