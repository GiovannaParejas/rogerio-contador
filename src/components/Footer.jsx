const Footer = () => {
  return (
    <footer className="bg-branco px-6 py-5">
      <div className="mx-auto flex min-h-15 max-w-300 items-center justify-center text-center">
        <p className="text-footer text-sm lg:text-[0.90625rem]">
          © {new Date().getFullYear()} Rogério Contador | Consultoria
          Empresarial para PME’s | Feito por Farol Comunicação
        </p>
      </div>
    </footer>
  );
};

export default Footer;
