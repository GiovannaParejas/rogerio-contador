import Header from "./components/Header";
import Hero from "./components/Hero";
import Servicos from "./components/Servicos";
import Beneficios from "./components/Beneficios";
import Sobre from "./components/Sobre"
import Depoimentos from "./components/Depoimentos";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Servicos/>
      <Beneficios/>
      <Sobre/>
      <Depoimentos/>
    </div>
  );
};

export default App;
