import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import { finishes, PhoneArt } from "@/components/landing/PhoneArt";
import { Shell } from "@/components/landing/Shell";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";
import { phones } from "@/data/phones";

export const Route = createFileRoute("/celular/$id")({
  loader: ({ params }) => {
    const phone = phones.find((item) => item.id === params.id);
    if (!phone) throw notFound();
    return phone;
  },
  head: () => ({
    meta: [{ title: "Celular | PLAY" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: PhonePage,
});

function PhonePage() {
  const phone = Route.useLoaderData();
  const [tone, setTone] = useState(phone.tone);
  return (
    <Shell key={phone.id}>
      <section className="bg-night pb-20 pt-40 text-paper">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2">
          <div className="rounded-md bg-panel px-6 py-12">
            <PhoneArt tone={tone} view="pair" className="enter mx-auto w-full max-w-md" />
            <div
              role="group"
              aria-label="Acabamento do exemplo"
              className="mt-8 flex justify-center gap-2"
            >
              {finishes.map((finish, index) => (
                <button
                  key={finish.name}
                  type="button"
                  aria-pressed={tone === index}
                  onClick={() => setTone(index)}
                  className="inline-flex min-h-11 items-center gap-2 rounded border border-paper/15 px-4 text-sm font-bold aria-pressed:border-brand-aqua"
                >
                  <span className="size-4 rounded-full" style={{ background: finish.body }} />
                  {finish.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Link
              to="/celulares"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-paper/70"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Celulares
            </Link>
            <h1 className="section-title mt-3">{phone.name}</h1>
            <p className="mt-5 text-paper/70">Página de exemplo de um aparelho.</p>
            <dl className="mt-8 divide-y divide-paper/12 border-y border-paper/12">
              {["Cores", "Armazenamento", "Garantia", "Parcelamento"].map((label) => (
                <div key={label} className="flex justify-between gap-4 py-4">
                  <dt className="font-bold">{label}</dt>
                  <dd className="text-paper/65">Consultar</dd>
                </div>
              ))}
            </dl>
            <WhatsAppButton
              message={`Oi, PLAY! Quero saber sobre o ${phone.name}.`}
              className="mt-8"
            >
              Consultar este aparelho
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </Shell>
  );
}
