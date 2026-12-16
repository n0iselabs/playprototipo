import { deliverySteps } from "@/data/play";

export function Delivery() {
  return (
    <section className="bg-paper section-pad text-ink" aria-labelledby="receber-title">
      <div className="site-container">
        <h2 id="receber-title" className="section-title">
          Do WhatsApp até você
        </h2>
        <ol className="mt-10 grid border-y border-ink/15 md:grid-cols-3">
          {deliverySteps.map((step, index) => (
            <li
              key={step.number}
              className="border-b border-ink/15 py-8 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-display text-5xl font-extrabold tracking-[-0.05em]">{step.number}</span>
              <h3 className="mt-8 font-display text-2xl font-extrabold">{step.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink/65">{step.description}</p>
              <span className="sr-only">Etapa {index + 1} de 3</span>
            </li>
          ))}
        </ol>
        <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/70">
          Mora fora do ABC? Pergunte se há envio para sua cidade.
        </p>
      </div>
    </section>
  );
}
