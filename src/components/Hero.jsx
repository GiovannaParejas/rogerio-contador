import Botao from "./Botao";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden min-h-[calc(100svh-89px)] menu:min-h-[calc(100svh-97px)] flex items-center justify-center px-6 py-10 sm:p-10 md:p-20"
    >
      <video
        src="/hero-fundo.mp4"
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-verde-secundario/75"></div>
      <div className="relative flex w-full flex-col gap-5 text-center text-branco lg:w-4/5 lg:max-w-240">
        <div className="flex flex-col gap-2.5">
          <h1 className="font-bold text-[1.875rem] sm:text-[2rem] lg:text-[3rem]">
            Dificuldades na gestão da sua empresa?
          </h1>
          <p className="text-branco/85 font-medium text-[0.8125rem] sm:text-[0.9375rem] lg:text-[1.125rem]">
            Conte com a ajuda de um especialista em pequenos negócios para
            ajudar você a melhorar as finanças empresariais – e até mesmo as
            pessoais.
          </p>
        </div>
        <Botao href="https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio." className="rounded-xl px-10 py-4 self-center font-medium text-[0.875rem] lg:text-[1rem]">Quero saber mais</Botao>
      </div>
    </section>
  );
};

export default Hero;
