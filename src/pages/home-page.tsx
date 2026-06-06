/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import Hero from "../components/sections/hero";
import TrustBar from "../components/sections/trust-bar";
import LearningPathways from "../components/sections/learning-pathways";
import FindYourPath from "../components/sections/find-your-path";
import ProgramGrid from "../components/sections/program-grid";
import ForBusiness from "../components/sections/for-business";
import MastersRow from "../components/sections/masters-row";
import GrandMasters from "../components/sections/grand-masters";
import WhyEt from "../components/sections/why-et";
import StrategicEdge from "../components/sections/strategic-edge";
import Outcomes from "../components/sections/outcomes";
import Testimonials from "../components/sections/testimonials";
import CustomExecEd from "../components/sections/custom-exec-ed";
import Formats from "../components/sections/formats";
import GrandMasterclass from "../components/sections/grand-masterclass";
import Certification from "../components/sections/certification";
import Community from "../components/sections/community";
import Faq from "../components/sections/faq";
import FinalCta from "../components/sections/final-cta";
import ProgrammeDebugPanel from "../components/debug/programme-debug-panel";
import ProgrammePrimitivesPreview from "../components/debug/programme-primitives-preview";

export default function HomePage() {
  return (
    <main>
      <Hero />
      
      <ProgramGrid />
      <MastersRow />
      
      <GrandMasters />
      
      <StrategicEdge />
      
      
      <TrustBar />
      <FindYourPath />
      
      <LearningPathways />
      <WhyEt />
      <ForBusiness />
      <Outcomes />
      <Testimonials />
      <CustomExecEd />
      <Formats />
      <GrandMasterclass />
      <Certification />
      <Community />
      <Faq />
      <FinalCta />
      <ProgrammeDebugPanel />
      <ProgrammePrimitivesPreview />
    </main>
  );
}
