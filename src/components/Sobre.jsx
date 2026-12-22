import TituloSecao from "./TituloSecao";
import rogerioPerfil from "../assets/rogerio-perfil.webp";

const Sobre = () => {
  return (
    <section
      id="sobre"
      className="px-6 py-10 sm:px-12.5 md:px-20 md:py-15 flex flex-col gap-6.25 sm:gap-8.75 lg:gap-12.5"
    >
      <TituloSecao subtitulo="A pessoa que vai resolver os problemas da sua empresa.">
        Conheça seu <span className="text-verde-primario">consultor</span>
      </TituloSecao>
      <div className="flex flex-col items-center gap-6.25 sm:gap-7.5 lg:gap-10 w-full mx-auto lg:grid lg:grid-cols-[2fr_5fr] lg:w-4/5 lg:max-w-240">
        <img
          src={rogerioPerfil}
          alt="Retrato de Rogério Batista"
          width={900}
          height={972}
          loading="lazy"
          className="w-7/10 sm:w-3/5 lg:w-full h-auto"
        />
        <div className="flex flex-col text-center lg:text-left gap-6.25">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-bold text-[2.125rem] sm:text-[2.5rem] lg:text-[2.875rem] text-verde-secundario">
              Rogério Batista
            </h3>
            <p className="italic text-texto text-[0.9375rem] font-medium">
              Empreendedor, Administrador e Contador
            </p>
          </div>
          <p className="font-medium text-[0.9375rem] text-texto/80 sm:text-base">
            Com mais de 30 anos de experiência como administrador, percebi que
            existem problemas e dificuldades comuns que os micro empresários
            enfrentam. Por isso, estou aqui para ajudar a melhorar a gestão e
            saúde financeira dos pequenos negócios.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sobre;
