import { useEffect, useRef, useState } from "react";

export const useAparecer = () => {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observador.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (ref.current) observador.observe(ref.current);
    return () => observador.disconnect();
  }, []);

  return [ref, visivel];
};
