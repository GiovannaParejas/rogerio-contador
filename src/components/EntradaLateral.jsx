import { useAparecer } from "../hooks/useAparecer";

const EntradaLateral = ({ lado, className = "", children }) => {
  const [ref, visivel] = useAparecer();
  const deslocamento =
    lado === "esquerda"
      ? "motion-safe:-translate-x-full"
      : "motion-safe:translate-x-full";

  return (
    <li ref={ref}>
      <div
        className={`h-full motion-safe:transition-all motion-safe:duration-1250 ${
          visivel
            ? "opacity-100 translate-x-0"
            : `motion-safe:opacity-0 ${deslocamento}`
        } ${className}`}
      >
        {children}
      </div>
    </li>
  );
};

export default EntradaLateral;