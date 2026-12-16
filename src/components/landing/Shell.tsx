import type { ReactNode } from "react";

import { PlayChat } from "@/components/chat/PlayChat";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { Motion } from "./Motion";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Motion />
      <Header />
      <main>{children}</main>
      <Footer />
      <PlayChat />
    </>
  );
}
