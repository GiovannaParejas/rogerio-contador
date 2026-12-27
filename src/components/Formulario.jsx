import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const formatarTelefone = (valor) => {
  const numeros = valor.replace(/\D/g, "").slice(0, 11);
  const ddd = numeros.slice(0, 2);

  if (numeros.length <= 2) return numeros.length ? `(${numeros}` : "";
  if (numeros.length <= 6) return `(${ddd}) ${numeros.slice(2)}`;
  if (numeros.length <= 10)
    return `(${ddd}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  return `(${ddd}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
};

const validar = (dados) => {
  const erros = {};
  if (dados.nome.trim() === "") erros.nome = "Por favor, informe seu nome.";
  if (dados.telefone.replace(/\D/g, "").length < 10)
    erros.telefone = "Por favor, informe um WhatsApp válido.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim()))
    erros.email = "Por favor, informe um e-mail válido.";
  return erros;
};

const classeRotulo =
  "block mb-1.5 text-xs font-semibold tracking-wider text-verde-primario uppercase";

const classeCampo =
  "w-full px-3.5 py-3 rounded-[10px] bg-fundo-campo border-[1.5px] border-borda-campo text-sm font-medium text-verde-secundario placeholder:text-texto-suave placeholder:font-normal transition-all focus:outline-none focus:border-verde-primario focus:bg-branco focus:ring-3 focus:ring-verde-primario/30 aria-invalid:border-erro aria-invalid:bg-red-50";

const Formulario = () => {
  const [dados, setDados] = useState({
    nome: "",
    telefone: "",
    email: "",
    mensagem: "",
  });

  const [erros, setErros] = useState({});

  const atualizarCampos = (evento) => {
    const { name, value } = evento.target;
    const valorFinal = name === "telefone" ? formatarTelefone(value) : value;
    setDados({ ...dados, [name]: valorFinal });
    if (erros[name]) setErros({ ...erros, [name]: undefined });
  };

  const enviar = (evento) => {
    evento.preventDefault();

    const novosErros = validar(dados);
    setErros(novosErros);

    const camposComErro = Object.keys(novosErros);
    if (camposComErro.length > 0) {
      document.getElementById(camposComErro[0]).focus();
      return;
    }

    let texto =
      "Olá, Rogério! Quero melhorar a saúde financeira do meu negócio.\n\n";
    texto += "*Dados*\n\n";
    texto += `*Nome:* ${dados.nome.trim()}\n`;
    texto += `*WhatsApp:* ${dados.telefone.trim()}\n`;
    texto += `*E-mail:* ${dados.email.trim()}`;

    if (dados.mensagem.trim() !== "") {
      texto += `\n\n*Mensagem:*\n${dados.mensagem.trim()}`;
    }

    const url = `https://wa.me/5511957969825?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      className="bg-branco rounded-2xl w-full max-w-125 mx-auto px-5 py-6 sm:px-7 sm:py-8 border border-borda-campo shadow-[0_4px_20px_rgba(18,76,84,0.06)] flex flex-col"
      onSubmit={enviar}
      noValidate
    >
      <h3 className="text-lg sm:text-xl font-bold leading-[1.3] text-verde-secundario mb-1.5">
        Melhore a saúde financeira do seu negócio!
      </h3>
      <p className="text-[0.8125rem] font-medium text-texto-suave mb-6">
        Preencha seus dados e vamos conversar sobre o seu negócio.
      </p>

      <div className="mb-4">
        <label htmlFor="nome" className={classeRotulo}>
          Nome
          <span aria-hidden="true" className="text-erro">
            {" "}
            *
          </span>
        </label>
        <input
          id="nome"
          name="nome"
          value={dados.nome}
          onChange={atualizarCampos}
          autoComplete="name"
          type="text"
          placeholder="Seu nome"
          aria-invalid={erros.nome ? "true" : "false"}
          aria-describedby={erros.nome ? "erro-nome" : undefined}
          className={classeCampo}
          required
        />
        {erros.nome && (
          <p id="erro-nome" className="mt-1.5 text-xs font-medium text-erro">
            {erros.nome}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="telefone" className={classeRotulo}>
          WhatsApp
          <span aria-hidden="true" className="text-erro">
            {" "}
            *
          </span>
        </label>
        <input
          id="telefone"
          name="telefone"
          value={dados.telefone}
          onChange={atualizarCampos}
          autoComplete="tel"
          type="tel"
          placeholder="(11) 99999-9999"
          inputMode="numeric"
          aria-invalid={erros.telefone ? "true" : "false"}
          aria-describedby={erros.telefone ? "erro-telefone" : undefined}
          className={classeCampo}
          required
        />
        {erros.telefone && (
          <p
            id="erro-telefone"
            className="mt-1.5 text-xs font-medium text-erro"
          >
            {erros.telefone}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className={classeRotulo}>
          E-mail
          <span aria-hidden="true" className="text-erro">
            {" "}
            *
          </span>
        </label>
        <input
          id="email"
          name="email"
          value={dados.email}
          onChange={atualizarCampos}
          autoComplete="email"
          type="email"
          placeholder="seu@email.com"
          aria-invalid={erros.email ? "true" : "false"}
          aria-describedby={erros.email ? "erro-email" : undefined}
          className={classeCampo}
          required
        />
        {erros.email && (
          <p id="erro-email" className="mt-1.5 text-xs font-medium text-erro">
            {erros.email}
          </p>
        )}
      </div>

      <div className="mb-4">
        <label htmlFor="mensagem" className={classeRotulo}>
          Mensagem (opcional)
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          value={dados.mensagem}
          onChange={atualizarCampos}
          placeholder="Como posso te ajudar?"
          maxLength={500}
          className={`${classeCampo} min-h-22.5 resize-y`}
        ></textarea>
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 mt-2 py-3.5 rounded-[10px] bg-whatsapp text-branco text-[0.9375rem] font-semibold cursor-pointer transition-all hover:bg-whatsapp-escuro motion-safe:hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(37,211,102,0.3)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-escuro"
      >
        <FaWhatsapp aria-hidden="true" className="size-5" /> Enviar pelo
        WhatsApp
      </button>
      <p className="mt-3.5 text-center text-xs text-texto-suave">
        Você será direcionado ao WhatsApp para finalizar o envio.
      </p>
    </form>
  );
};

export default Formulario;
