import { MECHANIC_META } from "../../engine/evidence";
import { Button } from "../components/Button";
import { EvidenceBadge } from "../components/EvidenceBadge";

interface EvidenceScreenProps {
  onHome: () => void;
}

function CitationLink({
  href,
  label,
  pmid,
}: {
  href: string;
  label: string;
  pmid: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      <span className="citation-label">{label}</span>
      <span className="pmid">PMID {pmid}</span>
    </a>
  );
}

export function EvidenceScreen({ onHome }: EvidenceScreenProps) {
  return (
    <section className="screen evidence-screen">
      <p className="eyebrow">Evidence</p>
      <h1>What each mechanic can and cannot claim</h1>
      <p className="lede">
        The app is built from a PRISMA-style umbrella review of 249 reviews and trials. Each
        mechanic carries its own claim boundary; there is no combined “brain training works”
        claim.
      </p>

      <nav className="evidence-jump" aria-label="Jump to a mechanic">
        <span className="evidence-jump-label">Jump to</span>
        {Object.values(MECHANIC_META).map((meta) => (
          <button
            type="button"
            className="evidence-jump-chip"
            aria-label={`Jump to ${meta.name}`}
            onClick={() => {
              const reduced = document.documentElement.classList.contains("reduced-motion");
              document
                .getElementById(`evidence-${meta.id}`)
                ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
              window.history.replaceState(null, "", `#evidence-${meta.id}`);
            }}
            key={meta.id}
          >
            {meta.name}
          </button>
        ))}
      </nav>

      <div className="stack">
        {Object.values(MECHANIC_META).map((meta) => (
          <article className="card evidence-card" id={`evidence-${meta.id}`} key={meta.id}>
            <div className="card-top">
              <div>
                <p className="eyebrow">{meta.tagline}</p>
                <h2>{meta.name}</h2>
              </div>
              <EvidenceBadge level={meta.claimLevel} />
            </div>
            <p className="claim">{meta.claim}</p>
            <p className="fine">{meta.qualifier}</p>
            <h3>Not claimed</h3>
            <ul>
              {meta.notClaimed.map((claim) => (
                <li key={claim}>{claim}</li>
              ))}
            </ul>
            <h3>Sources</h3>
            <ul className="citations">
              {meta.citations.map((citation) => (
                <li key={citation.pmid}>
                  <CitationLink
                    href={`https://pubmed.ncbi.nlm.nih.gov/${citation.pmid}/`}
                    label={citation.label}
                    pmid={citation.pmid}
                  />
                </li>
              ))}
            </ul>
            <p className="fine">Safety: {meta.safety}</p>
          </article>
        ))}
      </div>

      <aside className="notice">
        <h3>How Motivation mode is bounded</h3>
        <p>
          Motivation mode adds variable bonus momentum, streaks, a near-best cue, corrective
          N-back off-by-one feedback and optional bonus-only risk. It never changes your cognitive scores. Core progress is banked
          before any risk, odds are disclosed, and the mode can be switched off. The same
          mechanisms are implicated in gambling harm, which is why the stakes are cosmetic and
          capped.
        </p>
        <ul className="citations">
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/19217383/"
              label="Clark et al. (2009): near misses increase desire to play"
              pmid="19217383"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/20712818/"
              label="Losses disguised as wins are as arousing as real wins"
              pmid="20712818"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/33028074/"
              label="Global gaming-disorder prevalence: 3.05%"
              pmid="33028074"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34982715/"
              label="Gamification meta-analysis: short-term effects"
              pmid="34982715"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/41171624/"
              label="Gamified mHealth raised activity short-term; no long-term follow-up"
              pmid="41171624"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35989930/"
              label="Motivation supports adherence, not game-format outcomes"
              pmid="35989930"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37531408/"
              label="Gameplay features, not genre labels, predict transfer"
              pmid="37531408"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/29172564/"
              label="Action-game effects shrink in interventions and with bias correction"
              pmid="29172564"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/36201384/"
              label="Deposits cut uptake and loss frames underperform gain frames"
              pmid="36201384"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37469930/"
              label="Hypernudging and autonomy: why rewards stay conspicuous and optional"
              pmid="37469930"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/26657967/"
              label="Reward can bias what is learned, so momentum never changes scores"
              pmid="26657967"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/27590829/"
              label="Cue-reactivity models explain why no real stakes or push cues"
              pmid="27590829"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/27697851/"
              label="Landmark review: trained-task gains, little everyday transfer"
              pmid="27697851"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34251578/"
              label="No general memory, cognition or everyday gain from commercial brain training"
              pmid="34251578"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/28092015/"
              label="Only 7 of 18 commercial programs had clinical studies; just 2 Level I"
              pmid="28092015"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/32943742/"
              label="Commercial game gains were domain-selective, not general"
              pmid="32943742"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/32266520/"
              label="No clinical benefit claim: an umbrella review found small effects with unclear value"
              pmid="32266520"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/30030318/"
              label="Active-control and global-cognition effects were null"
              pmid="30030318"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/40410069/"
              label="No gait, balance or fall-prevention claim: the app has no motor component"
              pmid="40410069"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/31800322/"
              label="Balance gains came from movement-based exergames, not screen-only tasks"
              pmid="31800322"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/32589482/"
              label="20 of 23 aging videogame studies found physical gains, mostly from exergames"
              pmid="32589482"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34819097/"
              label="Exergame intervention outperformed physical training for balance and reduced falls"
              pmid="34819097"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/42525971/"
              label="Pure cognitive training did not improve balance or single-task mobility"
              pmid="42525971"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/28442405/"
              label="Exergaming cognition gains paired movement with mental demand"
              pmid="28442405"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/40304821/"
              label="Dual-task cognitive gains are clinical, movement-based findings"
              pmid="40304821"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/42318508/"
              label="Endurance gains required pairing mental training with physical exercise"
              pmid="42318508"
            />
          </li>
          <li>
            Reward prediction, goal-gradient and rare-reward effects amplify pursuit, so bonuses
            stay small, cosmetic and never randomized.{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/27069377/"
              label="Schultz 2016: dopamine prediction error"
              pmid="27069377"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/26063627/"
              label="Li 2016: jackpot goal-gradient"
              pmid="26063627"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/31760581/"
              label="Larche 2021: rare rewards raise arousal"
              pmid="31760581"
            />
          </li>
        </ul>
      </aside>

      <aside className="notice">
        <h3>Near transfer vs far transfer</h3>
        <p>
          Near transfer means improvement on a task close to what you practised. Far transfer
          means improvement in an untrained skill or everyday life. The evidence supports near
          transfer far more reliably than far transfer, which is why this app reports blocks
          separately and makes no intelligence claim.
        </p>
        <p className="fine" data-testid="transfer-gradient-evidence">
          Three meta-analyses of chess, music and working-memory training found that effect sizes
          shrink as study quality rises and far transfer rarely occurs.{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/29276344/"
            label="Sala & Gobet 2017: does far transfer exist?"
            pmid="29276344"
          />
        </p>
        <p className="fine" data-testid="transfer-support-evidence">
          Practice gains are task-specific: task-switching and memory-strategy training improve
          the trained tasks most reliably, and spatial training helps trained navigation.{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/19840052/"
            label="Karbach & Kray 2009: near transfer exceeds far"
            pmid="19840052"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/22423647/"
            label="Gross 2012: trained-memory gains only"
            pmid="22423647"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/41570544/"
            label="Llana 2026: trained spatial tasks improve"
            pmid="41570544"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/32565174/"
            label="Luis-Ruiz 2020: near gains, inconsistent far transfer"
            pmid="32565174"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/35432071/"
            label="Vartanian 2022: training lowers frontoparietal activation"
            pmid="35432071"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/39822168/"
            label="Vafa 2025: type and duration interact with outcomes"
            pmid="39822168"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/37257469/"
            label="Ishibashi 2023: game gains were domain-specific"
            pmid="37257469"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/27613718/"
            label="Strategy training improved trained EF; far transfer sparse"
            pmid="27613718"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/41576774/"
            label="Bai 2026: interventions target different EF subdomains"
            pmid="41576774"
          />
        </p>
        <p className="fine" data-testid="mechanism-evidence">
          Brain-imaging meta-analyses find training-related activation changes in frontoparietal and
          subcortical regions, and even direct neurofeedback of neural signals rarely improved lab
          task performance. These are mechanism markers, not evidence of broader or everyday
          benefit.{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/39395643/"
            label="Zhang 2024: working-memory training activation changes"
            pmid="39395643"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/42092905/"
            label="Li 2026: neural signatures accompany trained-task gains"
            pmid="42092905"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/37148977/"
            label="Chiasson 2023: neural feedback rarely improved task performance"
            pmid="37148977"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/40371570/"
            label="Neurofeedback studies often lacked protocol guidance and process checks"
            pmid="40371570"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/25716351/"
            label="Insufficient evidence neurofeedback treats fatigue or cognitive impairment"
            pmid="25716351"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/24168522/"
            label="Blind placebo-controlled neurofeedback showed no neurocognitive gain"
            pmid="24168522"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/35360168/"
            label="Sham-controlled brain-training effects had null-spanning confidence intervals"
            pmid="35360168"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/34117795/"
            label="Healthy-adult EF neurofeedback review: too few studies to meta-analyse"
            pmid="34117795"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/36460294/"
            label="Adding tDCS to working-memory training gave only a small transfer gain"
            pmid="36460294"
          />{" "}
          <CitationLink
            href="https://pubmed.ncbi.nlm.nih.gov/39376507/"
            label="tDCS plus cognitive training improved older-adult working memory, but it needs a stimulator"
            pmid="39376507"
          />
        </p>
        <h3 data-testid="not-supported-heading">What the review does not support</h3>
        <ul className="citations" data-testid="not-supported-list">
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/22612437/"
              label="No general-intelligence or academic gain from working-memory training"
              pmid="22612437"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/27325761/"
              label="No real Gf gain from placebo expectancy alone"
              pmid="27325761"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/36977764/"
              label="No ADHD symptom treatment from computerized training (blinded outcomes)"
              pmid="36977764"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/25721181/"
              label="No WM-training transfer to ADHD symptoms or academics"
              pmid="25721181"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/29445867/"
              label="No ADHD treatment claim: neurofeedback follow-up gains came from unblinded parent ratings"
              pmid="29445867"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/31221690/"
              label="No ADHD treatment claim: methylphenidate beat neurofeedback head-to-head in pooled trials"
              pmid="31221690"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35471754/"
              label="No ADHD treatment claim: theta/beta neurofeedback beat waitlist but not stimulant medication"
              pmid="35471754"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34697957/"
              label="No ADHD treatment claim: neurofeedback did not improve tested EF in children across 10 RCTs"
              pmid="34697957"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37477014/"
              label="No ADHD treatment claim: computerized EF training in ADHD children showed mixed, biased results"
              pmid="37477014"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/24607830/"
              label="No established everyday-function benefit in healthy adults"
              pmid="24607830"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/31002885/"
              label="No broad transfer to untrained domains or daily life"
              pmid="31002885"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/22841936/"
              label="Everyday-life generalization remains unresolved"
              pmid="22841936"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/33631438/"
              label="Even positive clinical reviews lacked everyday-function indicators"
              pmid="33631438"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35918712/"
              label="Daily-living gains were small and did not last"
              pmid="35918712"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37065695/"
              label="No proven extra working-memory benefit from combining exercise with cognitive training"
              pmid="37065695"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35399365/"
              label="Combined training added no memory or global-cognition benefit"
              pmid="35399365"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/38230719/"
              label="No reliable prediction of training response from baseline expectancy"
              pmid="38230719"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/33986652/"
              label="No validated baseline profile for assigning training"
              pmid="33986652"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37259962/"
              label="Too few prognostic studies to predict who benefits"
              pmid="37259962"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/33913064/"
              label="No mood-disorder treatment claim from consumer brain training"
              pmid="33913064"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/41765936/"
              label="No durable mood benefit from working-memory training"
              pmid="41765936"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/28086133/"
              label="Even clinical mood training had small, highly variable effects"
              pmid="28086133"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/32053021/"
              label="Casual videogame mood evidence is early: 13 unpooled studies"
              pmid="32053021"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34776024/"
              label="No mood-disorder treatment claim: depression biofeedback meta-analysis relied on self-reported symptoms"
              pmid="34776024"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/33587957/"
              label="No mood-disorder treatment claim: MDD neurofeedback trials mostly missed stringent quality standards"
              pmid="33587957"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/38533221/"
              label="No mood-disorder treatment claim: youth digital mental-health effect g=0.43 came from 10 experimental studies"
              pmid="38533221"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/41705303/"
              label="No mood-disorder treatment claim: older-adult digital mental-health gains were heterogeneous and strongest for VR or exergaming"
              pmid="41705303"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/42356174/"
              label="No significant digital-training benefit over active controls"
              pmid="42356174"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37874638/"
              label="Only 21.7% of comparative digital-therapeutic studies used a sham; shams were unvalidated"
              pmid="37874638"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/32002934/"
              label="No anxiety-treatment claim: biofeedback beat wait-list but not active or sham controls"
              pmid="32002934"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35842538/"
              label="No binaural-beats claim: cognitive evidence is mixed and parameter-dependent"
              pmid="35842538"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/21942932/"
              label="No dementia-prevention or training-treatment claim"
              pmid="21942932"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/25838501/"
              label="In dementia, training did not improve general cognition; stimulation gains rarely clinically significant"
              pmid="25838501"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/40299473/"
              label="No diagnostic claim: Noesis is not a validated screening tool"
              pmid="40299473"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/39269887/"
              label="Game scores correlate only moderately with clinical screening tests"
              pmid="39269887"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/29921507/"
              label="Validated screening tests need formal accuracy evidence; estimates vary widely"
              pmid="29921507"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/37043277/"
              label="No claim that games replace established interventions or care"
              pmid="37043277"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34101783/"
              label="Self-administered screening tools still vary in rigor; Noesis is not one"
              pmid="34101783"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/38151879/"
              label="No dementia prevention claim from a single-component app"
              pmid="38151879"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/39842256/"
              label="No general claim from domain-specific leisure-game gains"
              pmid="39842256"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/38541096/"
              label="No dementia claim: elderly neurofeedback memory trials were short-term and mostly unblinded"
              pmid="38541096"
            />
          </li>
          <li>
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/28165253/"
              label="No child-development or academic gain from memory training"
              pmid="28165253"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/24163706/"
              label="Child-training effects were weak; behavior gains lacked active controls"
              pmid="24163706"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/34085876/"
              label="Child WM gains did not reach academics or attention"
              pmid="34085876"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/35607814/"
              label="Isolated cognitive stimulation showed no benefit"
              pmid="35607814"
            />{" "}
            <CitationLink
              href="https://pubmed.ncbi.nlm.nih.gov/36603312/"
              label="Digital game-based training helped NDD children on trained cognitive tasks; retention uncertain"
              pmid="36603312"
            />
          </li>
        </ul>
      </aside>

      <Button variant="ghost" onClick={onHome}>
        Back to home
      </Button>
    </section>
  );
}
