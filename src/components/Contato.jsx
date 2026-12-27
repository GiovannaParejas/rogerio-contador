import Formulario from "./Formulario";
import TituloSecao from "./TituloSecao";

const Contato = () => {
  return (
    <section
      id="contato"
      className="bg-linear-90 from-verde-secundario to-verde-primario flex flex-col gap-8.75 sm:gap-11.25 px-6 py-10 sm:px-10 sm:py-15 lg:px-20"
    >
      <TituloSecao
        variante="escuro"
        subtitulo="Vamos, juntos, buscar o sucesso da sua empresa."
      >
        Entre em contato
      </TituloSecao>
      <div className="w-full max-w-300 mx-auto flex flex-col gap-5 lg:grid lg:grid-cols-2">
        <div><Formulario/></div>
        <div>contatos aqui</div>
      </div>
    </section>
  );
};

export default Contato;
