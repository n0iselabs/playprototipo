import { useRef, type MouseEvent, type PointerEvent } from "react";

/* Arrastar com o mouse rola a faixa; no toque, o navegador já faz isso sozinho. */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });

  const end = () => {
    const list = ref.current;
    if (!drag.current.active || !list) return;
    drag.current.active = false;
    list.removeAttribute("data-dragging");
  };

  const handlers = {
    onPointerDown: (event: PointerEvent<T>) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || !ref.current) return;
      drag.current = { active: true, moved: false, x: event.clientX, left: ref.current.scrollLeft };
    },
    onPointerMove: (event: PointerEvent<T>) => {
      const list = ref.current;
      if (!drag.current.active || !list) return;
      const distance = event.clientX - drag.current.x;
      if (!drag.current.moved && Math.abs(distance) < 6) return;
      drag.current.moved = true;
      list.setAttribute("data-dragging", "");
      list.scrollLeft = drag.current.left - distance;
    },
    onPointerUp: end,
    onPointerLeave: end,
    onDragStart: (event: MouseEvent<T>) => event.preventDefault(),
    /* Soltar depois de arrastar não deve abrir o link do cartão. */
    onClickCapture: (event: MouseEvent<T>) => {
      if (!drag.current.moved) return;
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    },
  };

  return { ref, handlers };
}
