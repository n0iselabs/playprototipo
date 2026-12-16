import { Link } from "@tanstack/react-router";
import { GENERAL_WHATSAPP_MESSAGE, navigation } from "@/data/play";

import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { WhatsAppButton } from "./WhatsAppButton";

export function Header() {
  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-night text-paper">
      <div className="site-container flex h-[72px] items-center justify-between gap-2 lg:h-20">
        <Link to="/" aria-label="PLAY Equipamentos Eletrônicos — início" className="shrink-0">
          <Logo compact className="w-[104px] lg:w-[124px]" />
        </Link>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              {...("hash" in item ? { hash: item.hash } : {})}
              className="inline-flex min-h-12 items-center text-sm font-semibold text-paper/75 transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <WhatsAppButton message={GENERAL_WHATSAPP_MESSAGE} compact>
            WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      <nav
        aria-label="Navegação principal para celular"
        className="site-container flex justify-between overflow-x-auto border-t border-paper/10 lg:hidden"
      >
        {navigation.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            {...("hash" in item ? { hash: item.hash } : {})}
            className="inline-flex min-h-12 shrink-0 items-center px-2 text-[13px] font-semibold text-paper/80 first:pl-0 last:pr-0"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
