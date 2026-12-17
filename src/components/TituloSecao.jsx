const variantes = {
  claro: {
    titulo: "text-texto",
    subtitulo: "text-texto/80",
  },
  escuro: {
    titulo: "text-branco",
    subtitulo: "text-branco/80",
  },
};

const TituloSecao = ({ subtitulo, variante = "claro", className = "", children }) => {
  return (
    <div className={`flex flex-col gap-2.5 text-center ${className}`}>
      <h2
        className={`text-[1.375rem] font-bold sm:text-[1.75rem] lg:text-[2.25rem] ${variantes[variante].titulo}`}
      >
        {children}
      </h2>
      <p
        className={`text-[0.9375rem] font-medium sm:text-[1rem] lg:text-[1.125rem] ${variantes[variante].subtitulo}`}
      >
        {subtitulo}
      </p>
    </div>
  );
};

export default TituloSecao;