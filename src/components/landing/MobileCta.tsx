import { useEffect, useState } from "react";

import { GENERAL_WHATSAPP_MESSAGE } from "@/data/play";

import { WhatsAppButton } from "./WhatsAppButton";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const hero = document.getElementById("inicio");
      if (hero) setVisible(hero.getBoundingClientRect().bottom <= 0);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-cta fixed inset-x-0 bottom-0 z-50 border-t border-paper/10 bg-night p-3 md:hidden">
      <WhatsAppButton message={GENERAL_WHATSAPP_MESSAGE} className="w-full">
        Chamar no WhatsApp
      </WhatsAppButton>
    </div>
  );
}
