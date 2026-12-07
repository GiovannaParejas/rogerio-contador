import logoMenu from "../assets/logoMenu.svg";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const linksMenu = [
  { texto: "Início", href: "#inicio" },
  { texto: "Serviços", href: "#servicos" },
  { texto: "Benefícios", href: "#beneficios" },
  { texto: "Sobre", href: "#sobre" },
  { texto: "Depoimentos", href: "#depoimentos" },
];

const Header = () => {
  const [menuAberto, setMenuAberto] = useState(false);
  const alternarMenu = () => setMenuAberto(!menuAberto);
  const fecharMenu = () => setMenuAberto(false);

  return (
    <header className="bg-branco sticky top-0 z-50 border-b border-borda-menu">
      <div className="flex justify-between items-center max-w-6xl mx-auto p-6 menu:py-1 menu:px-10">
        <a href="#inicio">
          <img
            src={logoMenu}
            alt="Rogério Batista - Contador | Consultor"
            width={150}
            height={40}
          />
        </a>

        <button
          type="button"
          onClick={alternarMenu}
          className="bg-verde-primario text-white p-2 rounded menu:hidden"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
        >
          {menuAberto ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>

        <nav
          id="menu-principal"
          className={`${menuAberto ? "flex" : "hidden"} w-full flex-col py-4 absolute left-0 top-full gap-3 bg-branco px-6 mt-px menu:w-auto menu:flex-row menu:items-center menu:flex menu:mt-0 menu:static menu:flex-1 menu:px-0`}
        >
          <ul className="flex flex-col gap-3 text-verde-secundario text-base font-medium menu:flex-row menu:gap-6 menu:mx-auto">
            {linksMenu.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={fecharMenu}
                  className="hover:text-verde-primario transition-colors duration-200"
                >
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/5511957969825?text=Ol%C3%A1%2C%20Rog%C3%A9rio!%20Quero%20melhorar%20a%20sa%C3%BAde%20financeira%20do%20meu%20neg%C3%B3cio."
            className="font-semibold rounded-xl bg-verde-primario text-branco py-2 px-6 hover:bg-branco transition-colors duration-200 border-2 border-verde-primario hover:text-verde-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-primario self-start menu:py-3.5 menu:px-7.5 menu:rounded-full"
            onClick={fecharMenu}
          >
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
