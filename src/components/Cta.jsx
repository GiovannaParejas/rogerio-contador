import Botao from "./Botao";

const Cta = () => {
  return (
    <section className="bg-branco px-6 py-7.5 sm:p-10">
      <div className="flex flex-col text-center rounded-xl bg-verde-primario gap-6.25 lg:gap-7.5 px-6 py-10 sm:p-10 md:p-7.5 lg:p-10 w-full max-w-300 mx-auto">
        <h2 className="text-branco font-bold text-2xl sm:text-[1.75rem] md:text-2xl lg:text-[2.375rem]">
          Empreender pode ser um desafio, por isso, estou aqui para garantir que
          seu sonho continue vivo.
        </h2>
        <Botao
          href="https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio."
          variante="claroPrimario"
          className="self-center rounded-xl px-10 py-3 md:py-2.5 lg:py-4 font-medium text-[0.9375rem] sm:text-base md:text-sm lg:text-base"
        >
          Falar com Rogério
        </Botao>
      </div>
    </section>
  );
};

export default Cta;
