import type { CSSProperties } from "react";
import { deliverySteps } from "@/data/play";

export function Delivery() {
  return (
    <section className="bg-panel section-pad text-paper tex-lines" aria-labelledby="receber-title">
      <div className="site-container">
        <h2 id="receber-title" data-anim="clip" className="section-title">
          Do WhatsApp até você
        </h2>
        <div data-anim="line" className="mt-10 h-0.5 origin-left bg-cta" />
        <ol className="mt-10 grid border-y border-paper/15 md:grid-cols-3">
          {deliverySteps.map((step) => (
            <li
              key={step.number}
              style={{ "--d": `${Number(step.number) * 220}ms` } as CSSProperties}
              data-anim="up"
              className="border-b border-paper/15 py-8 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-display text-5xl font-extrabold tracking-[-0.05em]">
                {step.number}
              </span>
              <h3 className="mt-8 font-display text-2xl font-extrabold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-paper/65">{step.description}</p>
            </li>
          ))}
        </ol>
        <p data-anim="up" className="mt-7 max-w-2xl text-base leading-relaxed text-paper/70">
          Mora fora do ABC? Pergunte se há envio para sua cidade.
        </p>
      </div>
    </section>
  );
}
