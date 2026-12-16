import { AccessoriesSection } from "@/components/sections/AccessoriesSection";
import { GamesSection } from "@/components/sections/GamesSection";
import { PhonesSection } from "@/components/sections/PhonesSection";
import { TechSection } from "@/components/sections/TechSection";

export function Areas() {
  return (
    <>
      <GamesSection />
      <PhonesSection />
      <TechSection />
      <AccessoriesSection />
    </>
  );
}
