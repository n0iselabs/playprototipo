import type { ReactNode } from "react";

import { whatsappUrl } from "@/data/play";
import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppIcon";

type WhatsAppButtonProps = {
  message: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
};

export function WhatsAppButton({ message, children, className, compact }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "on-dark btn-play btn-cut group inline-flex min-h-11 w-fit items-stretch justify-center text-center font-display text-[13px] font-extrabold text-paper",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("grid shrink-0 place-items-center", compact ? "pl-3" : "w-10 bg-ink/30")}
      >
        <WhatsAppIcon className="size-[18px]" />
      </span>
      <span
        className={cn(
          "flex flex-1 items-center justify-center gap-2.5 py-2",
          compact ? "pl-2 pr-4" : "px-4",
        )}
      >
        {children}
        {!compact && (
          <span
            aria-hidden="true"
            className="h-2.5 w-2 shrink-0 bg-brand-aqua transition-transform duration-300 [clip-path:polygon(0_0,100%_50%,0_100%)] group-hover:translate-x-1"
          />
        )}
      </span>
    </a>
  );
}
