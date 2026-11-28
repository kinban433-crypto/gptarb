import { Strengths, Clubs, Gallery } from "@/components/SchoolSections";
import { Hero } from "@/components/Hero";
import { ProofBar } from "@/components/ProofBar";
import { LevelFinder } from "@/components/LevelFinder";
import { Programs } from "@/components/Programs";
import { Method } from "@/components/Method";
import { Results } from "@/components/Results";
import { CasablancaStrip } from "@/components/CasablancaStrip";
import { Vault } from "@/components/Vault";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofBar />
      <Strengths />
      <Programs />
      <LevelFinder />
      <Clubs />
      <Method />
      <Results />
      <CasablancaStrip />
      <Gallery />
      <Vault />
      <FAQ />
      <FinalCTA />
    </>
  );
}
