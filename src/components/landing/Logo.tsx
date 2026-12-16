import logo from "@/assets/play-logo-branco.png.asset.json";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <img
      src={logo.url}
      alt="PLAY Equipamentos Eletrônicos"
      className={cn("h-auto w-[140px] max-w-none", className)}
      width={1664}
      height={832}
    />
  );
}
