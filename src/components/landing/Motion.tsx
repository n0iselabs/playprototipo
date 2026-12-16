import { useEffect } from "react";

/* Dispara as animações de entrada de [data-anim] quando o elemento aparece.
   Sem JavaScript, sem IntersectionObserver ou com movimento reduzido, nada é escondido. */
export function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-anim]").forEach((element) => observer.observe(element));
    document.documentElement.classList.add("anim");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("anim");
    };
  }, []);

  return null;
}
