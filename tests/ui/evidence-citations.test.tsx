// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MECHANIC_META } from "../../src/engine/evidence";
import { EvidenceScreen } from "../../src/ui/screens/EvidenceScreen";

afterEach(cleanup);

describe("evidence citation rows", () => {
  it("exposes every citation as one PubMed link carrying its PMID", () => {
    render(<EvidenceScreen onHome={vi.fn()} />);
    const links = screen.getAllByRole("link");
    const mechanicCitations = Object.values(MECHANIC_META).reduce(
      (count, meta) => count + meta.citations.length,
      0,
    );
    expect(links).toHaveLength(mechanicCitations + 95);
    for (const link of links) {
      expect(link.textContent).toMatch(/PMID \d+/);
      expect(link.getAttribute("href")).toMatch(
        /^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/$/,
      );
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toContain("noreferrer");
    }
    const gradient = screen.getByTestId("transfer-gradient-evidence");
    expect(gradient.textContent).toMatch(/far transfer rarely occurs/i);
    expect(gradient.querySelector("a")?.getAttribute("href")).toBe(
      "https://pubmed.ncbi.nlm.nih.gov/29276344/",
    );
    const support = screen.getByTestId("transfer-support-evidence");
    expect(support.textContent).toMatch(/task-specific/i);
    expect(support.querySelectorAll("a")).toHaveLength(9);
    expect(screen.getByText(/strategy training improved trained EF/i)).toBeTruthy();
    const mechanism = screen.getByTestId("mechanism-evidence");
    expect(mechanism.textContent).toMatch(/mechanism markers/i);
    expect(mechanism.querySelectorAll("a")).toHaveLength(10);
    expect(screen.getByText(/gamified mHealth raised activity short-term/i)).toBeTruthy();
    expect(mechanism.textContent).toMatch(/neurofeedback of neural signals rarely improved/i);
    expect(screen.getByText(/healthy-adult EF neurofeedback review: too few studies to meta-analyse/i)).toBeTruthy();
    expect(screen.getByText(/adding tDCS to working-memory training gave only a small transfer gain/i)).toBeTruthy();
    expect(screen.getByText(/tDCS plus cognitive training improved older-adult working memory, but it needs a stimulator/i)).toBeTruthy();
    expect(screen.getByText(/lacked protocol guidance and process checks/i)).toBeTruthy();
    expect(screen.getByText(/insufficient evidence neurofeedback treats fatigue/i)).toBeTruthy();
    expect(screen.getByText(/blind placebo-controlled neurofeedback showed no neurocognitive gain/i)).toBeTruthy();
    expect(screen.getByText(/null-spanning confidence intervals/i)).toBeTruthy();
    const notSupported = screen.getByTestId("not-supported-list");
    expect(notSupported.textContent).toMatch(/ADHD symptom treatment/i);
    expect(notSupported.textContent).toMatch(/no ADHD treatment claim: neurofeedback follow-up gains came from unblinded parent ratings/i);
    expect(notSupported.textContent).toMatch(/no ADHD treatment claim: methylphenidate beat neurofeedback head-to-head in pooled trials/i);
    expect(notSupported.textContent).toMatch(/no ADHD treatment claim: theta\/beta neurofeedback beat waitlist but not stimulant medication/i);
    expect(notSupported.textContent).toMatch(/no ADHD treatment claim: neurofeedback did not improve tested EF in children across 10 RCTs/i);
    expect(notSupported.textContent).toMatch(/no ADHD treatment claim: computerized EF training in ADHD children showed mixed, biased results/i);
    expect(notSupported.textContent).toMatch(/Everyday-function benefit/i);
    expect(notSupported.textContent).toMatch(/combining exercise/i);
    expect(notSupported.textContent).toMatch(/baseline expectancy/i);
    expect(notSupported.textContent).toMatch(/mood-disorder treatment/i);
    expect(notSupported.textContent).toMatch(/active controls/i);
    expect(notSupported.textContent).toMatch(/21\.7% of comparative digital-therapeutic studies used a sham/i);
    expect(notSupported.textContent).toMatch(/no anxiety-treatment claim: biofeedback beat wait-list but not active or sham controls/i);
    expect(notSupported.textContent).toMatch(/dementia-prevention/i);
    expect(notSupported.textContent).toMatch(/no dementia claim: elderly neurofeedback memory trials were short-term and mostly unblinded/i);
    expect(notSupported.textContent).toMatch(/validated screening tool/i);
    expect(notSupported.textContent).toMatch(/replace established interventions/i);
    expect(notSupported.textContent).toMatch(/child-development or academic/i);
    expect(notSupported.textContent).toMatch(/durable mood benefit/i);
    expect(notSupported.textContent).toMatch(/validated baseline profile/i);
    expect(screen.getByText(/too few prognostic studies to predict who benefits/i)).toBeTruthy();
    expect(screen.getByText(/no binaural-beats claim/i)).toBeTruthy();
    expect(screen.getByText(/validated screening tests need formal accuracy evidence/i)).toBeTruthy();
    expect(screen.getByText(/even clinical mood training had small, highly variable effects/i)).toBeTruthy();
    expect(screen.getByText(/casual videogame mood evidence is early: 13 unpooled studies/i)).toBeTruthy();
    expect(screen.getByText(/no mood-disorder treatment claim: depression biofeedback meta-analysis relied on self-reported symptoms/i)).toBeTruthy();
    expect(screen.getByText(/no mood-disorder treatment claim: MDD neurofeedback trials mostly missed stringent quality standards/i)).toBeTruthy();
    expect(screen.getByText(/no mood-disorder treatment claim: youth digital mental-health effect g=0.43 came from 10 experimental studies/i)).toBeTruthy();
    expect(screen.getByText(/no mood-disorder treatment claim: older-adult digital mental-health gains were heterogeneous and strongest for VR or exergaming/i)).toBeTruthy();
    expect(screen.getByText(/daily-living gains were small and did not last/i)).toBeTruthy();
    expect(screen.getByText(/endurance gains required pairing mental training with physical exercise/i)).toBeTruthy();
    expect(notSupported.textContent).toMatch(/dementia prevention claim/i);
    expect(notSupported.textContent).toMatch(/broad transfer to untrained domains/i);
    expect(notSupported.textContent).toMatch(/domain-specific leisure-game gains/i);
    expect(screen.getByText(/commercial game gains were domain-selective/i)).toBeTruthy();
    expect(notSupported.textContent).toMatch(/transfer to ADHD symptoms/i);
    expect(notSupported.textContent).toMatch(/child WM gains did not reach academics/i);
    expect(notSupported.textContent).toMatch(/isolated cognitive stimulation showed no benefit/i);
    expect(notSupported.textContent).toMatch(/digital game-based training helped NDD children on trained cognitive tasks; retention uncertain/i);
    expect(screen.getByText(/balance gains came from movement-based exergames/i)).toBeTruthy();
    expect(screen.getByText(/20 of 23 aging videogame studies found physical gains, mostly from exergames/i)).toBeTruthy();
    expect(screen.getByText(/exergame intervention outperformed physical training for balance and reduced falls/i)).toBeTruthy();
    expect(notSupported.textContent).toMatch(/everyday-life generalization remains unresolved/i);
    expect(screen.getByText(/no clinical benefit claim/i)).toBeTruthy();
    expect(screen.getByText(/training did not improve general cognition/i)).toBeTruthy();
    expect(screen.getByText(/only 7 of 18 commercial programs/i)).toBeTruthy();
    expect(notSupported.querySelectorAll("a")).toHaveLength(46);
    expect(screen.getByText(/lacked everyday-function indicators/i)).toBeTruthy();
    expect(screen.getByText(/game scores correlate only moderately/i)).toBeTruthy();
    expect(screen.getByText(/behavior gains lacked active controls/i)).toBeTruthy();
    expect(screen.getByText(/combined training added no memory or global-cognition benefit/i)).toBeTruthy();
  });
});
