import type { CSSProperties } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";

import { faqItems } from "@/data/play";

export function Faq() {
  return (
    <section className="bg-night section-pad text-paper tex-play" aria-labelledby="faq-title">
      <div className="site-container grid gap-10 lg:grid-cols-12">
        <h2 id="faq-title" data-anim="clip" className="section-title lg:col-span-4">
          Dúvidas
        </h2>
        <Accordion.Root
          type="single"
          collapsible
          className="border-t border-paper/15 lg:col-span-8"
        >
          {faqItems.map((item, index) => (
            <Accordion.Item
              key={item.question}
              data-anim="right"
              style={{ "--d": `${index * 90}ms` } as CSSProperties}
              value={`item-${index}`}
              className="border-b border-paper/15"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-[72px] w-full items-center justify-between gap-5 py-5 text-left font-display text-lg font-extrabold">
                  {item.question}
                  <Plus
                    aria-hidden="true"
                    className="size-6 shrink-0 transition-transform group-data-[state=open]:rotate-45"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden">
                <p className="max-w-2xl pb-6 pr-10 text-base leading-relaxed text-paper/70">
                  {item.answer}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
