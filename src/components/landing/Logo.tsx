import logo from "@/assets/play-logo-branco.svg";
import symbol from "@/assets/play-simbolo-branco.svg";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact }: LogoProps) {
  return (
    <img
      src={compact ? symbol : logo}
      alt="PLAY Equipamentos Eletrônicos"
      className={cn("h-auto w-[140px] max-w-none", className)}
      width={832}
      height={compact ? 346 : 416}
    />
  );
}
