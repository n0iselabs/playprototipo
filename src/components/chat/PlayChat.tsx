import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { WhatsAppIcon } from "@/components/landing/WhatsAppIcon";
import { chatNodes, findTopics, type ChatNode } from "@/data/chat";
import { GENERAL_WHATSAPP_MESSAGE, whatsappUrl } from "@/data/play";

import { Logo } from "@/components/landing/Logo";

export function PlayChat() {
  const [open, setOpen] = useState(false);
  const [trail, setTrail] = useState<ChatNode[]>([chatNodes["inicio"]!]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const scroller = useRef<HTMLDivElement | null>(null);
  const current = trail[trail.length - 1]!;

  const go = (node: ChatNode) => {
    setTrail((items) => [...items, node]);
    setTyping(true);
    setText("");
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    const typed = text.trim();
    if (!typed) return;
    const found = findTopics(typed);
    go({
      question: typed,
      answers: [
        found.length
          ? "Achei isto. Escolha um assunto ou mande direto no WhatsApp."
          : "Essa eu deixo para a equipe. Mande no WhatsApp que já vai com a sua mensagem.",
      ],
      options: [...found, "inicio"],
      whatsapp: `Oi, PLAY! ${typed}`,
    });
  };

  useEffect(() => {
    if (!typing) return;
    const timer = window.setTimeout(() => setTyping(false), 600);
    return () => window.clearTimeout(timer);
  }, [typing, trail.length]);

  useEffect(() => {
    scroller.current?.scrollTo?.({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [trail.length, typing, open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
      <Dialog.Trigger
        aria-label={open ? "Fechar o atendimento PLAY" : "Falar com a PLAY"}
        className="chat-launcher group on-dark fixed bottom-20 right-4 z-[61] md:bottom-5"
      >
        <span className="btn-cut block bg-cta p-[2px]">
          <span className="btn-cut flex h-12 items-center gap-2.5 bg-night px-2.5">
            {open ? (
              <X className="mx-2 size-6 text-paper" />
            ) : (
              <>
                <Logo compact className="w-[52px]" />
                <span className="hidden font-display text-xs font-extrabold leading-tight text-paper md:block">
                  Fale com
                  <br />a PLAY
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-whatsapp text-paper">
                  <WhatsAppIcon className="size-4" />
                </span>
              </>
            )}
          </span>
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onInteractOutside={(event) => event.preventDefault()}
          className="chat-window fixed bottom-[140px] right-3 z-[60] flex h-[min(560px,calc(100dvh-160px))] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-lg border border-brand-aqua/40 bg-night text-paper shadow-2xl md:bottom-[84px] md:h-[min(580px,calc(100dvh-120px))]"
        >
          <div className="flex items-center gap-3 on-dark border-b-2 border-brand-aqua bg-night px-4 py-3 text-paper">
            <Logo compact className="w-[84px]" />
            <div className="flex-1">
              <Dialog.Title className="font-display text-base font-extrabold leading-tight">
                Atendimento PLAY
              </Dialog.Title>
              <p className="text-xs text-paper/65">Assistente do site</p>
            </div>
            <Dialog.Close aria-label="Fechar" className="grid size-11 place-items-center">
              <X className="size-5" />
            </Dialog.Close>
          </div>

          <div ref={scroller} aria-live="polite" className="flex-1 overflow-y-auto bg-panel p-4">
            {trail.map((node, i) => (
              <div key={i}>
                {i > 0 && (
                  <p className="chat-bubble mb-3 ml-auto w-fit max-w-[82%] break-words rounded-lg rounded-br-none bg-cta px-3.5 py-2.5 text-sm font-bold text-ink">
                    {node.question}
                  </p>
                )}
                {!(typing && i === trail.length - 1) &&
                  node.answers.map((answer) => (
                    <p
                      key={answer}
                      className="chat-bubble mb-2 w-fit max-w-[88%] rounded-lg rounded-bl-none bg-paper/10 px-3.5 py-2.5 text-sm leading-relaxed"
                    >
                      {answer}
                    </p>
                  ))}
              </div>
            ))}

            {typing ? (
              <p
                aria-label="Preparando resposta"
                className="chat-dots w-fit rounded-lg rounded-bl-none bg-paper/10 px-4 py-3"
              >
                <i />
                <i />
                <i />
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {current.page && (
                  <Link
                    to={current.page.path}
                    onClick={() => setOpen(false)}
                    className="chat-bubble btn-cut flex min-h-11 basis-full items-center justify-center bg-paper px-4 text-sm font-extrabold text-night"
                  >
                    {current.page.label}
                  </Link>
                )}
                {current.options?.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => go(chatNodes[id]!)}
                    className="chat-bubble btn-cut min-h-11 flex-auto bg-paper/10 px-3.5 py-2 text-[13px] font-bold hover:bg-cta hover:text-ink"
                  >
                    {chatNodes[id]!.question}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-paper/10 p-3">
            <form onSubmit={send} className="mb-2 flex gap-2">
              <input
                value={text}
                onChange={(event) => setText(event.target.value)}
                aria-label="Escreva sua dúvida"
                placeholder="Escreva sua dúvida"
                maxLength={200}
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 rounded bg-paper/10 px-4 text-base placeholder:text-paper/50"
              />
              <button
                type="submit"
                aria-label="Enviar"
                disabled={!text.trim()}
                className="grid size-11 shrink-0 place-items-center rounded bg-cta text-ink disabled:opacity-40"
              >
                <SendHorizontal className="size-5" />
              </button>
            </form>
            <a
              href={whatsappUrl(current.whatsapp ?? GENERAL_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noreferrer"
              className="on-dark btn-play btn-cut flex min-h-11 items-center justify-center gap-2 font-display text-sm font-extrabold text-paper"
            >
              <WhatsAppIcon className="size-5" />
              Continuar no WhatsApp
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
