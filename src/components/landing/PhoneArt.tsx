import { useId } from "react";

import symbol from "@/assets/play-simbolo-branco.svg";
import { cn } from "@/lib/utils";

/* Acabamentos do exemplo: corpo do aparelho e degradê da tela. */
export const finishes = [
  { name: "Grafite", body: "#2a3237", edge: "#55636b", screen: ["#1FA9D7", "#38CCAA"] },
  { name: "Prata", body: "#c9d0d4", edge: "#eef2f4", screen: ["#38CCAA", "#06222a"] },
  { name: "Azul", body: "#155f79", edge: "#1FA9D7", screen: ["#1FA9D7", "#04131a"] },
] as const;

type PhoneArtProps = {
  tone?: number;
  view?: "front" | "back" | "pair";
  /* Imagem para a tela; sem ela, aparece o logo da PLAY sobre o degradê. */
  screen?: string;
  className?: string;
};

export function PhoneArt({ tone = 0, view = "front", screen, className }: PhoneArtProps) {
  const id = useId().replace(/:/g, "");
  const finish = finishes[tone % finishes.length]!;
  const width = view === "pair" ? 430 : 200;

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} 400`}
      className={cn("h-auto", className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`screen-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={finish.screen[0]} />
          <stop offset="1" stopColor={finish.screen[1]} />
        </linearGradient>
        <linearGradient id={`light-${id}`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <rect x="17" y="13" width="166" height="374" rx="28" />
        </clipPath>
      </defs>

      {view !== "back" && (
        <g className="phone-front">
          <path d="M8 96v26M8 134v46M192 140v62" stroke={finish.edge} strokeWidth="5" />
          <rect x="9" y="5" width="182" height="390" rx="36" fill={finish.edge} />
          <rect x="12" y="8" width="176" height="384" rx="33" fill="#05080a" />
          <g clipPath={`url(#clip-${id})`}>
            <rect x="17" y="13" width="166" height="374" fill={`url(#screen-${id})`} />
            {screen ? (
              <image
                href={screen}
                x="17"
                y="13"
                width="166"
                height="374"
                preserveAspectRatio="xMidYMid slice"
              />
            ) : (
              <image href={symbol} x="45" y="170" width="110" height="46" />
            )}
            <path d="M17 13h120L17 300Z" fill="#fff" opacity="0.07" />
          </g>
          <rect x="68" y="22" width="64" height="19" rx="9.5" fill="#05080a" />
        </g>
      )}

      {view !== "front" && (
        <g className="phone-back" transform={view === "pair" ? "translate(230 0)" : undefined}>
          <path d="M192 96v26M192 134v46M8 140v62" stroke={finish.edge} strokeWidth="5" />
          <rect x="9" y="5" width="182" height="390" rx="36" fill={finish.edge} />
          <rect x="12" y="8" width="176" height="384" rx="33" fill={finish.body} />
          <rect x="12" y="8" width="176" height="384" rx="33" fill={`url(#light-${id})`} />
          <rect x="22" y="18" width="156" height="108" rx="26" fill="#000" opacity="0.18" />
          {[
            [56, 48],
            [56, 98],
            [104, 73],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="22" fill={finish.edge} />
              <circle cx={cx} cy={cy} r="18" fill="#06090b" />
              <circle cx={cx} cy={cy} r="9" fill="#10242f" />
              <circle cx={cx! - 4} cy={cy! - 4} r="2.5" fill="#7fd8ff" />
            </g>
          ))}
          <circle cx="150" cy="48" r="8" fill="#f4ecd2" />
          <circle cx="150" cy="98" r="4" fill="#06090b" />
          <path d="M80 212l52 31-52 31Z" fill="#38CCAA" />
        </g>
      )}
    </svg>
  );
}
