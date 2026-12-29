import { FaWhatsapp } from "react-icons/fa";

const BotaoWhatsapp = () => {
  return (
    <a
      href="https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp (abre em nova aba)"
      className="fixed bottom-5 right-5 z-40 flex size-15 items-center justify-center rounded-full bg-whatsapp text-branco shadow-lg transition-colors hover:bg-whatsapp-escuro focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-escuro"
    >
      <FaWhatsapp aria-hidden="true" className="size-8" />
    </a>
  );
};

export default BotaoWhatsapp;