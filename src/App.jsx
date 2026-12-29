import Header from "./components/Header";
import Hero from "./components/Hero";
import Servicos from "./components/Servicos";
import Beneficios from "./components/Beneficios";
import Sobre from "./components/Sobre"
import Depoimentos from "./components/Depoimentos";
import Cta from "./components/Cta";
import Contato from "./components/Contato";
import Footer from "./components/Footer";
import BotaoWhatsapp from "./components/BotaoWhatsapp";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Servicos/>
      <Beneficios/>
      <Sobre/>
      <Depoimentos/>
      <Cta/>
      <Contato/>
      <Footer/>
      <BotaoWhatsapp/>
    </div>
  );
};

export default App;
