const base =
  "inline-block transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variantes = {
  primario:
    "bg-verde-primario text-branco hover:bg-branco hover:text-verde-primario focus-visible:outline-verde-primario",
  claroPrimario:
    "bg-branco text-verde-primario hover:bg-transparent hover:text-branco focus-visible:outline-branco border-2 border-branco",
  claroSecundario:
    "bg-branco text-verde-secundario hover:bg-transparent hover:text-branco focus-visible:outline-branco border-2 border-branco",
};

const Botao = ({
  href,
  variante = "primario",
  className = "",
  children,
  ...props
}) => {
  const externo = href.startsWith("http");

  return (
    <a
      href={href}
      target={externo ? "_blank" : undefined}
      rel={externo ? "noopener noreferrer" : undefined}
      className={`${base} ${variantes[variante]} ${className}`}
      {...props}
    >
      {children}
      {externo && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  );
};

export default Botao;
