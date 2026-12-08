const base =
  "inline-block transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2";

const variantes = {
  primario:
    "bg-verde-primario text-branco hover:bg-branco hover:text-verde-primario focus-visible:outline-verde-primario",
    claro: "", // TODO: preencher com as cores dos botões brancos do original
};

const Botao = ({ href, variante = "primario", className = "", children, ...props }) => {
  return (
    <a
      href={href}
      className={`${base} ${variantes[variante]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};

export default Botao;