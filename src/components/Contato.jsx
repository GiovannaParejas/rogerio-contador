import Formulario from "./Formulario";
import TituloSecao from "./TituloSecao";
import CardContato from "./CardContato";
import iconeWhatsapp from "../assets/icones/icone-contato-whatsapp.svg";
import iconeEmail from "../assets/icones/icone-contato-email.svg";
import iconeInstagram from "../assets/icones/icone-contato-instagram.svg";

const cardsContato = [
  {
    titulo: "Contato",
    itens: [
      {
        icone: iconeWhatsapp,
        rotulo: "WhatsApp:",
        texto: "(11) 95796-9825",
        href: "https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio.",
      },
      {
        icone: iconeEmail,
        rotulo: "E-mail:",
        texto: "roger.rbb@gmail.com",
        href: "mailto:roger.rbb@gmail.com",
      },
    ],
  },
  {
    titulo: "Redes Sociais",
    itens: [
      {
        icone: iconeInstagram,
        rotulo: "Instagram:",
        texto: "@rogeriocontadorconsultor",
        href: "https://www.instagram.com/rogeriocontadorconsultor/",
      },
    ],
  },
];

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
        <Formulario />
        <address className="not-italic flex flex-col gap-5 w-full sm:w-4/5 lg:w-full mx-auto">
          {cardsContato.map((card) => (
            <CardContato
              key={card.titulo}
              titulo={card.titulo}
              itens={card.itens}
            />
          ))}
        </address>
      </div>
    </section>
  );
};

export default Contato;
