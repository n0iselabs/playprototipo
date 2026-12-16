import { GENERAL_WHATSAPP_MESSAGE, navigation } from "@/data/play";

import { Logo } from "./Logo";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-night text-paper">
      <div className="site-container flex h-[72px] items-center justify-between gap-2 lg:h-20">
        <a href="#inicio" aria-label="PLAY Equipamentos Eletrônicos — início" className="shrink-0">
          <Logo className="w-[140px] lg:w-[164px]" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-12 items-center text-sm font-semibold text-paper/75 transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <WhatsAppButton
          message={GENERAL_WHATSAPP_MESSAGE}
          className="shrink-0 px-3 text-xs sm:px-5 sm:text-sm [&>svg]:hidden sm:[&>svg]:block"
        >
          Chamar no WhatsApp
        </WhatsAppButton>
      </div>

      <nav
        aria-label="Navegação principal para celular"
        className="site-container flex overflow-x-auto border-t border-paper/10 lg:hidden"
      >
        {navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex min-h-12 shrink-0 items-center px-4 text-sm font-semibold text-paper/80 first:pl-0"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
