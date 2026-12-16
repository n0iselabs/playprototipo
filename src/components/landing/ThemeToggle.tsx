import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/* Alterna claro e escuro e guarda a escolha neste aparelho. O padrão é o escuro. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset["theme"] === "light");
  }, []);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset["theme"] = next ? "light" : "dark";
    try {
      localStorage.setItem("play-theme", next ? "light" : "dark");
    } catch {
      /* armazenamento bloqueado: vale só nesta visita */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Mudar para o tema escuro" : "Mudar para o tema claro"}
      className="grid size-11 place-items-center rounded border border-paper/20 text-paper hover:border-brand-aqua"
    >
      {light ? (
        <Moon aria-hidden="true" className="size-5" />
      ) : (
        <Sun aria-hidden="true" className="size-5" />
      )}
    </button>
  );
}
