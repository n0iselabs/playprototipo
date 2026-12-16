import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { whatsappUrl } from "@/data/play";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  message: string;
  children: ReactNode;
  className?: string;
};

export function WhatsAppButton({ message, children, className }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded bg-whatsapp px-5 py-3 text-center text-sm font-bold text-paper transition-colors hover:bg-whatsapp-hover",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" className="size-5 shrink-0" strokeWidth={2.2} />
      <span>{children}</span>
    </a>
  );
}
