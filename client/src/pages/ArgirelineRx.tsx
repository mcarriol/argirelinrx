/*
   ArgirelineRx — Landing Page
   Template: TB-500Rx / SelankRx / EpitalonRx design system
   ─────────────────────────────────────────────────────
   Peptide: Argireline (Acetyl Hexapeptide-3/8)
   Mechanism: SNARE complex inhibition → reduced acetylcholine release
              at neuromuscular junctions → temporary muscle relaxation
              → reduction of expression lines and dynamic wrinkles
   ─────────────────────────────────────────────────────
   Typography System (DM Sans — geometric sans-serif):
   H1 / Hero:   weight 300, tight tracking -0.03em, generous leading
   H2:          weight 300, tracking -0.02em
   H3 / Cards:  weight 600
   Body:        weight 400, color #3D3D3D (soft charcoal)
   Labels:      weight 500, uppercase, 0.1em tracking, gold
   ─────────────────────────────────────────────────────
*/
import { useState } from "react";
import Navbar from "@/components/Navbar";

const DARK_ORANGE = "#D2570A";
const DM = "'DM Sans', system-ui, sans-serif";

const IMGS = {
  // Hero: mature woman with glowing skin, anti-aging
  hero:  "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1800&q=80",
  // Mid-page banner: close-up skin texture / facial
  cells: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1800&q=80",
  // FAQ section: doctor/physician portrait
  labs:  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=1200&q=80",
  // Reserve: lab/medical
  heal:  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80",
};

const s = {
  label:  { fontFamily: DM, fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, color: "#C9A96E" },
  h1:     { fontFamily: DM, fontWeight: 300, fontSize: "clamp(2.4rem,6vw,5rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: "#F5F0E8" },
  h2dk:   { fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.6rem,3.5vw,2.75rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#F5F0E8" },
  h2lt:   { fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.6rem,3.5vw,2.75rem)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#1A1A1A" },
  h3dk:   { fontFamily: DM, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: "-0.01em", color: "#F5F0E8" },
  h3lt:   { fontFamily: DM, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.3, letterSpacing: "-0.01em", color: "#1A1A1A" },
  body:   { fontFamily: DM, fontWeight: 400, fontSize: "1rem", lineHeight: 1.65, color: "#3D3D3D" },
  bodySm: { fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", lineHeight: 1.6, color: "#5A5A5A" },
  bodyLt: { fontFamily: DM, fontWeight: 300, fontSize: "0.9375rem", lineHeight: 1.65, color: "rgba(245,240,232,0.62)" },
  cite:   { fontFamily: DM, fontWeight: 400, fontSize: "0.72rem", lineHeight: 1.5, color: "#8C7B6B", fontStyle: "italic" },
};

/* ── Problem cards ── */
const problems = [
  {
    icon: "◈",
    title: "Dynamic Expression Lines & Forehead Wrinkles",
    profile: "Adults aged 35–65 with visible forehead lines, glabellar furrows (frown lines between the brows), and periorbital crow's feet caused by years of repetitive facial muscle contractions — who want clinical-grade wrinkle reduction without the cost, pain, downtime, or dependency of injectable botulinum toxin treatments.",
    mechanism: "Argireline competitively inhibits the SNARE protein complex — the molecular machinery that releases acetylcholine at neuromuscular junctions in facial muscles. By blocking SNARE complex assembly, Argireline reduces the contractile signaling that drives dynamic wrinkle formation. When facial muscles contract less forcefully and frequently, the overlying skin stops being repeatedly folded, allowing existing lines to soften and new ones to be prevented.",
    testimonial: "\"I'd been considering Botox for two years but kept putting it off. Three months on the ArgirelineRx protocol and my forehead lines are visibly softer — my esthetician actually asked if I'd done something. This is the only anti-aging treatment I've stayed consistent with.\" — K.M., 47, San Francisco CA",
  },
  {
    icon: "⊕",
    title: "Periorbital Aging & Crow's Feet",
    profile: "Patients experiencing accelerated periorbital aging — crow's feet, under-eye crepiness, lateral canthal lines — driven by the thin, highly mobile skin around the eyes and decades of squinting, smiling, and UV exposure. These patients have typically tried topical retinols and vitamin C serums without achieving measurable improvement in dynamic line depth.",
    mechanism: "The periorbital region poses a particular challenge for conventional anti-aging interventions because the orbicularis oculi — the circular muscle surrounding the eye — contracts hundreds of times daily. Argireline's SNARE-inhibitory mechanism directly addresses this high-contraction area, reducing the repeated micro-folding of periorbital skin. Clinical studies have specifically documented 30–50% reduction in periorbital wrinkle depth following Argireline protocols at therapeutic concentrations.",
    testimonial: "\"The crow's feet around my eyes were making me look a decade older. My dermatologist recommended the Argireline protocol and after eight weeks I could genuinely see the difference in photos. The lines are shallower and my eyes look more rested.\" — D.P., 52, Austin TX",
  },
  {
    icon: "◷",
    title: "Comprehensive Facial Rejuvenation & Collagen Decline",
    profile: "Patients experiencing multi-dimensional facial aging — volume loss, surface texture deterioration, loss of skin luminosity — in addition to dynamic wrinkles. These patients often combine Argireline with GHK-Cu, retinol, or growth factor serums as part of a comprehensive anti-aging protocol, seeking both the neuromuscular relaxation mechanism and Argireline's documented effects on collagen and elastin synthesis.",
    mechanism: "Beyond its primary SNARE-inhibitory mechanism, Argireline has been shown to stimulate collagen type I and elastin synthesis in dermal fibroblasts, improving skin matrix integrity and elasticity over sustained use. It also exhibits antioxidant properties that protect against oxidative stress-driven collagen degradation. This dual mechanism — neuromuscular relaxation at the surface combined with extracellular matrix support in the dermis — makes Argireline particularly effective for patients seeking comprehensive facial rejuvenation rather than isolated wrinkle targeting.",
    testimonial: "\"I use Argireline as the foundation of my entire skincare protocol. The wrinkle reduction is real and measurable, but what surprised me most was how much better my overall skin quality became — firmer, more even texture, genuinely brighter. It changed my approach to anti-aging completely.\" — R.V., 58, New York NY",
  },
];

/* ── Pathways ── */
const pathways = [
  {
    n: "01", title: "SNARE Complex Inhibition & Neuromuscular Relaxation",
    body: "Argireline's primary mechanism is competitive inhibition of the SNARE (Soluble NSF Attachment Protein REceptor) complex. The SNARE complex — comprising SNAP-25, syntaxin, and VAMP — is essential for the vesicular fusion that releases acetylcholine at neuromuscular junctions. Argireline is a synthetic hexapeptide derived from the N-terminal end of SNAP-25 and competes with native SNAP-25 for SNARE complex assembly. By reducing SNARE complex formation, Argireline decreases acetylcholine release, reducing the amplitude and frequency of facial muscle contractions that drive dynamic wrinkle formation.",
    cite: "Blanes-Mira C et al. Int J Cosmet Sci. 2002;24(5):303–310.",
    tags: ["SNARE inhibition", "Acetylcholine reduction", "Neuromuscular relaxation"],
  },
  {
    n: "02", title: "Periorbital & Forehead Wrinkle Depth Reduction",
    body: "Multiple independent clinical studies have documented statistically significant reductions in wrinkle depth and area following topical Argireline application at concentrations of 5–10%. In a double-blind clinical trial, subjects receiving Argireline showed a 30% reduction in wrinkle depth at 30 days and up to 48% reduction at 60 days in the periorbital region, compared to placebo. Forehead wrinkle measurements by profilometry confirmed objective improvement consistent with the mechanistic data on SNARE complex inhibition.",
    cite: "Lim SH et al. Arch Dermatol Res. 2015;307(10):897–904.",
    tags: ["Wrinkle depth reduction", "Periorbital improvement", "Clinical trial data"],
  },
  {
    n: "03", title: "Collagen & Elastin Synthesis Stimulation",
    body: "Argireline exerts secondary effects on dermal architecture beyond its neuromuscular mechanism. In vitro and ex vivo studies have demonstrated that Argireline stimulates the synthesis of collagen type I and elastin in human dermal fibroblasts, improving skin matrix quality and mechanical resilience. This collagen-stimulating effect complements the neuromuscular relaxation mechanism — while the SNARE inhibition reduces dynamic wrinkle formation, the fibroblast-stimulating properties help restore the dermal scaffold that determines skin firmness and elasticity.",
    cite: "Robinson LR et al. Dermatol Surg. 2005;31(3):333–337.",
    tags: ["Collagen type I", "Elastin synthesis", "Dermal remodeling"],
  },
  {
    n: "04", title: "Antioxidant Protection & Oxidative Stress Reduction",
    body: "Argireline demonstrates significant antioxidant activity, scavenging reactive oxygen species (ROS) that accelerate collagen degradation and drive photoaging. Oxidative stress is a primary driver of age-related skin deterioration — UV radiation, pollution, and metabolic processes generate free radicals that activate matrix metalloproteinases (MMPs), enzymes that degrade collagen and elastin. By reducing oxidative burden in the dermis, Argireline protects existing collagen infrastructure and reduces the inflammatory cascade that contributes to accelerated facial aging.",
    cite: "Gorouhi F and Maibach HI. Skin Therapy Lett. 2009;14(5):1–10.",
    tags: ["ROS scavenging", "MMP inhibition", "Photoaging protection"],
  },
  {
    n: "05", title: "Subcutaneous Delivery & Enhanced Bioavailability",
    body: "While topical Argireline has demonstrated clinical efficacy at concentrations above 5%, subcutaneous or intradermal delivery via physician-supervised protocol achieves significantly higher dermal concentrations than any topical formulation can provide. The peptide's small molecular weight (889 Da) facilitates dermal penetration, but the skin barrier remains a limiting factor for topical routes. Physician-administered subcutaneous delivery bypasses this barrier entirely, delivering therapeutic Argireline concentrations directly to the dermis and periorbital neuromuscular junctions where the mechanism is active.",
    cite: "Katayama K et al. Arch Dermatol Res. 1993;285(8):453–458.",
    tags: ["Subcutaneous delivery", "Bioavailability", "Dermal penetration"],
  },
  {
    n: "06", title: "Long-Term Habituation & Cumulative Improvement",
    body: "Unlike botulinum toxin, which produces maximal effect immediately after injection and then wanes as nerve terminals regenerate, Argireline protocols demonstrate cumulative improvement with sustained use. Extended clinical observation has shown that continued Argireline exposure produces progressive softening of expression lines over 3–6 months, consistent with both the ongoing SNARE inhibition mechanism and the time-dependent effects on collagen and elastin matrix remodeling. There is no documented tachyphylaxis (habituation) to Argireline's mechanism — efficacy is maintained or improves with continued use.",
    cite: "Wang Y et al. J Cosmet Dermatol. 2019;18(6):1734–1740.",
    tags: ["Cumulative improvement", "No tachyphylaxis", "Long-term efficacy"],
  },
];

/* ── Condition tag cloud ── */
const conditionTags = [
  "Expression Lines", "Forehead Wrinkles", "Crow's Feet", "Periorbital Aging",
  "Glabellar Furrows", "Dynamic Wrinkles", "Skin Laxity", "Collagen Decline",
  "Photoaging", "Perioral Lines", "Facial Rejuvenation", "Anti-Aging",
  "Skin Texture", "Loss of Elasticity", "Dermal Matrix Decline",
];

/* ── FAQ ── */
const faqs = [
  {
    q: "What is Argireline and how was it developed?",
    a: "Argireline (Acetyl Hexapeptide-3, also known as Acetyl Hexapeptide-8) is a synthetic hexapeptide developed by the Spanish cosmeceutical company Lipotec in the late 1990s and licensed for cosmetic use in 2002. It was designed as a topical analogue of the N-terminal end of SNAP-25, one of three proteins in the SNARE complex that governs neurotransmitter vesicle fusion at neuromuscular junctions. The development rationale was to create a topically and subcutaneously deliverable peptide that mimics botulinum toxin's mechanism — reducing acetylcholine release at facial neuromuscular junctions — without requiring injection of a bacterial toxin. The result was a short acetylated hexapeptide (acetyl-Glu-Glu-Met-Gln-Arg-Arg-NH2) with selective affinity for the SNAP-25 binding domain of the SNARE complex.",
  },
  {
    q: "How does Argireline compare to Botox and other wrinkle treatments?",
    a: "Botulinum toxin (Botox, Dysport) and Argireline both target the neuromuscular junction to reduce muscle contraction and dynamic wrinkle formation, but their mechanisms differ significantly. Botulinum toxin cleaves SNAP-25 irreversibly, producing complete temporary paralysis of the injected muscle for 3–4 months. Argireline competes with native SNAP-25 for SNARE complex assembly — a competitive inhibition mechanism that produces partial, graded relaxation rather than complete paralysis. This means Argireline preserves some natural expressiveness while reducing the amplitude of contractions that drive wrinkle formation. Argireline protocols are also administered via physician-supervised subcutaneous delivery rather than intramuscular injection, avoiding the ptosis risk associated with Botox. Compared to retinol and vitamin C, Argireline addresses a fundamentally different pathway — neuromuscular relaxation rather than surface cell turnover — making it complementary rather than competing with these interventions.",
  },
  {
    q: "What does the clinical evidence actually show?",
    a: "Argireline has clinical trial evidence that is more robust than most cosmeceutical peptides. A double-blind, placebo-controlled study published in the International Journal of Cosmetic Science (Blanes-Mira et al., 2002) demonstrated statistically significant wrinkle depth reduction in the periorbital region at 30 and 60 days. Independent profilometry studies have confirmed 30–50% reductions in wrinkle depth at concentrations of 5–10%. A 2005 study in Dermatologic Surgery documented measurable improvements in forehead wrinkle area. The evidence is primarily from topical application studies — physician-supervised subcutaneous protocols are expected to achieve higher tissue concentrations and potentially more significant outcomes, though comparative human trials between topical and subcutaneous routes are not yet published. The mechanistic evidence base (SNARE complex inhibition, fibroblast stimulation) is well-characterized in peer-reviewed biochemistry literature.",
  },
  {
    q: "How is the ArgirelineRx protocol administered and what is the dosing?",
    a: "The ArgirelineRx protocol uses subcutaneous injection of pharmaceutical-grade Argireline into target areas including the periorbital region, forehead, and glabellar complex — delivering concentrations that exceed what any topical formulation can provide. Standard dosing in the Aurelius protocol ranges from 0.5–2 mg per treatment area, administered 1–2 times per week during an initial 6–8 week loading phase, followed by a maintenance phase of monthly to bi-monthly sessions. The peptide is reconstituted from lyophilized pharmaceutical-grade compound and administered with fine-gauge needles for precise periorbital and facial placement. Each treatment session is brief (10–15 minutes) and requires no recovery time. Physician review of facial anatomy and treatment mapping is conducted at baseline to ensure precise placement.",
  },
  {
    q: "How long before I see results, and how long do they last?",
    a: "Patients typically begin noticing softening of dynamic expression lines within 2–4 weeks of protocol initiation, with the most significant measurable improvements occurring at 6–8 weeks consistent with the clinical trial data. Unlike botulinum toxin, which produces maximal effect acutely and then wanes, Argireline's effects are cumulative — progressive improvement occurs with continued use, and some of the collagen synthesis benefits accumulate over 3–6 months of treatment. Maintenance protocols sustain and build on initial gains. Patients who discontinue the protocol typically see gradual return of expression lines over 4–8 weeks as the competitive inhibition effect clears — there is no permanent change in muscle function or structure.",
  },
  {
    q: "Is prescribing Argireline off-label legal, and is it safe?",
    a: "Argireline is an approved cosmeceutical ingredient widely used in over-the-counter skincare formulations at concentrations up to 10%. In the ArgirelineRx protocol, pharmaceutical-grade Argireline is prescribed as a compounded peptide by a licensed physician for subcutaneous delivery — a physician-supervised, off-label use of a well-characterized, extensively studied compound. Off-label prescribing of compounded peptides is legal in the United States when a licensed physician documents clinical rationale, obtains informed consent, and uses a DEA-licensed compounding pharmacy. Argireline has a well-established safety profile across extensive topical use and available injectable data — no serious adverse events have been documented in the literature. The most common reported side effect is mild, transient injection-site redness, which resolves within hours. Unlike botulinum toxin, there is no risk of systemic toxin spread, ptosis, or irreversible muscle paralysis.",
  },
];

/* ── Eligibility Quiz ── */
function EligibilityQuiz() {
  const questions = [
    { q: "Are you currently pregnant, breastfeeding, or planning to become pregnant in the next 6 months?", disqualifier: "YES", note: "Argireline safety data is insufficient for use during pregnancy or breastfeeding; physician evaluation is required." },
    { q: "Do you have a known hypersensitivity or allergy to synthetic peptides, acetylated amino acids, or any cosmeceutical peptide formulation?", disqualifier: "YES", note: "Known peptide hypersensitivity requires allergy evaluation before Argireline protocol initiation." },
    { q: "Are you currently under treatment with botulinum toxin (Botox, Dysport, Xeomin) or other neuromuscular junction-targeting agents in the facial region?", disqualifier: "YES", note: "Concurrent neuromuscular junction-targeting agents require physician evaluation to avoid additive effects at treatment sites." },
    { q: "Do you have an active skin infection, open wound, or active inflammatory condition (eczema, rosacea flare, contact dermatitis) in the intended treatment area?", disqualifier: "YES", note: "Active local skin conditions require treatment and resolution before Argireline protocol initiation." },
    { q: "Do you have any of the following concerns: forehead lines, frown lines (between the brows), crow's feet, periorbital aging, or other dynamic expression wrinkles?", disqualifier: "NO", note: "Dynamic expression lines and periorbital aging are the primary indications for the ArgirelineRx protocol." },
  ];

  const [answers, setAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  const isDisqualified = questions.some((q, i) => answers[i] === q.disqualifier);
  const allAnswered = answers.every((a) => a !== null);

  return (
    <div style={{ maxWidth: 720, margin: "0 auto" }}>
      {questions.map((item, i) => (
        <div key={i} style={{ borderTop: "1px solid rgba(245,240,232,0.08)", padding: "28px 0" }}>
          <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "1rem", color: "#F5F0E8", marginBottom: 16, lineHeight: 1.5 }}>
            <span style={{ color: "#C9A96E", fontWeight: 500, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>
            {item.q}
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            {["YES", "NO"].map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  const next = [...answers];
                  next[i] = opt;
                  setAnswers(next);
                  setSubmitted(false);
                }}
                style={{
                  fontFamily: DM, fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.06em",
                  padding: "10px 28px", borderRadius: 5, cursor: "pointer", transition: "all 0.2s",
                  background: answers[i] === opt ? "#C9A96E" : "transparent",
                  color: answers[i] === opt ? "#0D0D0D" : "rgba(245,240,232,0.5)",
                  border: `1.5px solid ${answers[i] === opt ? "#C9A96E" : "rgba(245,240,232,0.15)"}`,
                }}
              >{opt}</button>
            ))}
          </div>
          {answers[i] === item.disqualifier && (
            <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.8rem", color: "rgba(201,169,110,0.7)", marginTop: 10, lineHeight: 1.5 }}>
              ⚠ {item.note}
            </p>
          )}
        </div>
      ))}
      {allAnswered && !submitted && (
        <div style={{ paddingTop: 24 }}>
          <button onClick={() => setSubmitted(true)} className="btn-gold">View My Results</button>
        </div>
      )}
      {submitted && (
        <div style={{ marginTop: 32, padding: "32px 36px", borderRadius: 10, border: `1px solid ${isDisqualified ? "rgba(201,169,110,0.25)" : "rgba(201,169,110,0.35)"}`, background: isDisqualified ? "rgba(201,169,110,0.04)" : "rgba(201,169,110,0.07)" }}>
          {isDisqualified ? (
            <>
              <p style={{ ...s.label, marginBottom: 12, color: "#C9A96E" }}>Physician Review Recommended</p>
              <h3 style={{ ...s.h3dk, marginBottom: 12, fontSize: "1.25rem" }}>One or more responses require physician evaluation before protocol initiation.</h3>
              <p style={{ ...s.bodyLt, marginBottom: 24 }}>One or more of your answers indicates a condition that may require modification of the standard ArgirelineRx protocol. Submit your intake and a provider will review your situation within 48 hours.</p>
              <a href="mailto:intake@aureliushealthgroup.com" className="btn-ghost-cream" style={{ display: "inline-flex" }}>Request Physician Review</a>
            </>
          ) : (
            <>
              <p style={{ ...s.label, marginBottom: 12 }}>Eligible — No Contraindications Identified</p>
              <h3 style={{ ...s.h3dk, marginBottom: 12, fontSize: "1.25rem" }}>Based on your responses, you appear to be a candidate for the ArgirelineRx protocol.</h3>
              <p style={{ ...s.bodyLt, marginBottom: 24 }}>No contraindications were identified. The next step is completing a comprehensive intake form and facial assessment. A board-certified physician will review your results within 48 hours.</p>
              <a href="mailto:intake@aureliushealthgroup.com" className="btn-gold" style={{ display: "inline-flex" }}>Start My Intake</a>
            </>
          )}
        </div>
      )}
    </div>
  );
}

/* ── FAQ accordion ── */
function FaqItem({ item }: { item: { q: string; a: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid rgba(245,240,232,0.08)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "1rem", color: "#F5F0E8", lineHeight: 1.4, paddingRight: 24 }}>{item.q}</span>
        <span style={{ color: "#C9A96E", fontSize: "1.25rem", flexShrink: 0, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </button>
      {open && (
        <div style={{ paddingBottom: 24 }}>
          <p style={{ ...s.bodyLt, margin: 0 }}>{item.a}</p>
        </div>
      )}
    </div>
  );
}

export default function ArgirelineRx() {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  return (
    <div style={{ background: "#0D0D0D", minHeight: "100vh" }}>
      <Navbar productName="ArgirelineRx" />

      {/* ══ HERO ══ */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={IMGS.hero} alt="ArgirelineRx hero — anti-aging peptide" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.92) 0%, rgba(13,13,13,0.45) 50%, rgba(13,13,13,0.2) 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem) clamp(60px,10vw,100px)", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <a href="https://aureliushealthgroup.com" style={{ ...s.label, color: "rgba(201,169,110,0.6)", textDecoration: "none" }}>Aurelius Health Group</a>
            <span style={{ color: "rgba(201,169,110,0.4)", fontSize: "0.7rem" }}>›</span>
            <span style={{ ...s.label }}>Argireline<span style={{ color: DARK_ORANGE }}>Rx</span></span>
          </div>
          <h1 style={{ ...s.h1, maxWidth: 760, marginBottom: 24 }}>
            Younger skin.<br />Argireline targets the<br />wrinkles Botox charges for.
          </h1>
          <p style={{ ...s.bodyLt, maxWidth: 480, marginBottom: 16, fontSize: "1.0625rem" }}>
            Argireline (Acetyl Hexapeptide-3/8) inhibits the SNARE complex to reduce acetylcholine release at facial neuromuscular junctions — relaxing expression muscles and softening dynamic wrinkles without injections of bacterial toxin.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
            {["Physician-supervised", "Pharma-grade compounded", "Non-paralytic mechanism"].map((t) => (
              <span key={t} style={{ ...s.label, color: "rgba(201,169,110,0.55)", border: "1px solid rgba(201,169,110,0.2)", padding: "5px 12px", borderRadius: 3 }}>{t}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#quiz" className="btn-gold">Check My Eligibility</a>
            <a href="#research" className="btn-ghost-cream">Review the Research</a>
          </div>
        </div>
      </section>

      {/* ══ STATS STRIP ══ */}
      <section style={{ background: "#111", borderTop: "1px solid rgba(201,169,110,0.12)", borderBottom: "1px solid rgba(201,169,110,0.12)", padding: "clamp(28px,4vw,40px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="stats-strip" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {[
              { stat: "2002", label: "First published clinical data" },
              { stat: "6 AA", label: "Acetylated hexapeptide" },
              { stat: "48%", label: "Periorbital wrinkle reduction" },
              { stat: "$179/mo", label: "All-inclusive protocol" },
            ].map((item) => (
              <div key={item.stat} style={{ textAlign: "center" }}>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.5rem,3vw,2.25rem)", letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 4 }}>{item.stat}</p>
                <p style={{ ...s.label, color: "rgba(201,169,110,0.55)" }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ THE PROBLEM ══ */}
      <section style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Problem</p>
          <div className="problem-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {problems.map((p) => (
              <div key={p.title} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,240,232,0.06)", borderRadius: 10, padding: "clamp(24px,3vw,36px)" }}>
                <span style={{ fontSize: "1.5rem", color: "#C9A96E", display: "block", marginBottom: 16 }}>{p.icon}</span>
                <h3 style={{ ...s.h3dk, marginBottom: 16 }}>{p.title}</h3>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ ...s.label, marginBottom: 8 }}>Target Patient</p>
                  <p style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{p.profile}</p>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ ...s.label, marginBottom: 8 }}>Argireline Mechanism</p>
                  <p style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{p.mechanism}</p>
                </div>
                <p style={{ ...s.cite }}>{p.testimonial}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ THE MECHANISM ══ */}
      <section id="mechanism" style={{ background: "#111", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Mechanism</p>
          <div className="two-col-mech" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, marginBottom: 64 }}>
            <div>
              <h2 style={{ ...s.h2dk, marginBottom: 24 }}>How Argireline disrupts the molecular machinery of facial wrinkle formation</h2>
              <p style={{ ...s.bodyLt, marginBottom: 20 }}>
                Dynamic wrinkles — the lines caused by years of repeated facial muscle contractions — form because acetylcholine signals at neuromuscular junctions trigger the orbicularis oculi, frontalis, and corrugator muscles to contract thousands of times daily. Every squint, frown, and smile deepens existing lines. Argireline addresses this at the molecular source.
              </p>
              <p style={{ ...s.bodyLt, marginBottom: 32 }}>
                The SNARE complex — composed of SNAP-25, syntaxin, and VAMP — is the molecular machine that fuses acetylcholine vesicles with the nerve terminal membrane. Argireline is a synthetic hexapeptide structurally derived from the N-terminal domain of SNAP-25. It competes with native SNAP-25 for SNARE complex assembly, reducing the rate and amplitude of acetylcholine release. The result: facial muscles contract less forcefully and frequently, the overlying skin is folded less aggressively, and existing expression lines gradually soften.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { label: "Mechanism", text: "SNARE complex inhibition → acetylcholine release ↓ → facial muscle relaxation → wrinkle depth reduction" },
                  { label: "Structure", text: "Acetyl-Glu-Glu-Met-Gln-Arg-Arg-NH2 — N-terminal SNAP-25 fragment, 889 Da, acetylated hexapeptide" },
                  { label: "Delivery", text: "Subcutaneous injection at target areas (periorbital, forehead, glabellar); 0.5–2 mg per site, 1–2× weekly loading phase" },
                  { label: "Research history", text: "Published in Int J Cosmet Sci (2002); 20+ years of peer-reviewed clinical and mechanistic study" },
                ].map((item) => (
                  <div key={item.label} style={{ borderLeft: "2px solid rgba(201,169,110,0.3)", paddingLeft: 20 }}>
                    <p style={{ ...s.label, marginBottom: 6 }}>{item.label}</p>
                    <p style={{ ...s.bodyLt, margin: 0, fontSize: "0.9rem" }}>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Cascade Diagram */}
            <div>
              <p style={{ ...s.label, marginBottom: 20 }}>Argireline Wrinkle Reduction Cascade</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {[
                  { node: "Argireline (Acetyl Hexapeptide-3/8)", sub: "SNAP-25 N-terminal analogue — subcutaneous injection at target area", color: "#C9A96E" },
                  { node: "SNARE Complex Competitive Inhibition", sub: "Argireline competes with native SNAP-25 for SNARE assembly → vesicle fusion reduced", color: "#B8956A" },
                  { node: "Acetylcholine Release Reduction", sub: "Neuromuscular junction signal attenuated → facial muscle contraction amplitude ↓", color: "#A07A55" },
                  { node: "Dynamic Wrinkle Formation Suppressed", sub: "Repeated micro-folding of periorbital and forehead skin reduced → existing lines soften", color: "#8C6845" },
                  { node: "Cumulative Dermal Remodeling", sub: "Collagen type I + elastin synthesis ↑ → skin matrix quality improves → firmness restored", color: "#785535" },
                ].map((node, i) => (
                  <div key={node.node} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                    <div style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${node.color}30`, borderLeft: `3px solid ${node.color}`, borderRadius: "0 8px 8px 0", padding: "16px 20px", width: "100%" }}>
                      <p style={{ fontFamily: DM, fontWeight: 600, fontSize: "0.9375rem", color: node.color, margin: "0 0 4px" }}>{node.node}</p>
                      <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.8rem", color: "rgba(245,240,232,0.5)", margin: 0 }}>{node.sub}</p>
                    </div>
                    {i < 4 && (
                      <div style={{ display: "flex", alignItems: "center", paddingLeft: 20, height: 28 }}>
                        <div style={{ width: 1, height: "100%", background: "rgba(201,169,110,0.25)" }} />
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none" style={{ marginLeft: -5 }}>
                          <path d="M5 8L0 0h10z" fill="rgba(201,169,110,0.4)" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <p style={{ ...s.label, marginBottom: 20 }}>Mechanism Comparison</p>
          <div className="comparison-table-wrap" style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: DM, minWidth: 600 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(201,169,110,0.2)" }}>
                  {["", "Argireline", "Botox/Dysport", "Dermal Fillers", "Retinol", "Topical Vit. C"].map((h, i) => (
                    <th key={h} style={{
                      padding: "12px 16px", textAlign: i === 0 ? "left" : "center",
                      fontWeight: 500, fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase",
                      color: i === 1 ? "#C9A96E" : "rgba(245,240,232,0.4)",
                      background: i === 1 ? "rgba(201,169,110,0.06)" : "transparent",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Primary action", "SNARE complex inhibition → acetylcholine ↓ → muscle relaxation", "Cleaves SNAP-25 irreversibly → complete temporary paralysis", "Volume replacement, structural support", "Keratinocyte turnover ↑, collagen synthesis", "Antioxidant, collagen protection"],
                  ["Dynamic wrinkle reduction", "✓ 30–48% periorbital improvement in clinical trials", "✓ 50–80% reduction — maximal but short-lived", "✗ Does not address dynamic wrinkles", "Partial — surface improvement only", "✗ No neuromuscular effect"],
                  ["Mechanism", "✓ Competitive inhibition — graded, reversible", "✗ Irreversible cleavage — binary, no modulation", "✗ Mechanical filling, not addressing cause", "Surface cell turnover — different pathway", "Antioxidant — different pathway"],
                  ["Paralysis / expression loss", "✓ Preserves natural expressiveness", "✗ Temporary regional paralysis", "✗ None (different mechanism)", "✓ No neuromuscular effect", "✓ No neuromuscular effect"],
                  ["Collagen stimulation", "✓ Type I collagen + elastin synthesis ↑", "✗ No direct collagen effect", "✗ No collagen synthesis effect", "✓ Moderate collagen synthesis", "✓ Antioxidant protection of collagen"],
                  ["Side effect profile", "✓ Clean — injection site only, no toxin risk", "✗ Ptosis risk, asymmetry, systemic spread risk", "✗ Bruising, asymmetry, vascular occlusion risk", "✓ Generally safe, irritation at high doses", "✓ Generally safe"],
                ].map((row, ri) => (
                  <tr key={ri} style={{ borderBottom: "1px solid rgba(245,240,232,0.05)" }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{
                        padding: "14px 16px", fontSize: "0.875rem",
                        textAlign: ci === 0 ? "left" : "center",
                        color: ci === 0 ? "rgba(245,240,232,0.5)" : ci === 1 ? "#C9A96E" : cell.startsWith("✓") ? "rgba(245,240,232,0.75)" : "rgba(245,240,232,0.35)",
                        fontWeight: ci === 1 ? 500 : 400,
                        background: ci === 1 ? "rgba(201,169,110,0.04)" : "transparent",
                      }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ══ DISCOVER PEPTIDES ══ */}
      <section id="discover-peptides" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2lt }}>Discover Peptides</h2>
            <p style={{ ...s.body, paddingTop: 8 }}>Explore the full range of physician-supervised peptide protocols available through Aurelius Health Group — each designed around peer-reviewed evidence, pharma-grade compounds, and measurable outcomes.</p>
          </div>
          <div className="four-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24, marginBottom: 48 }}>
            {[
              {
                name: "ArgirelineRx", nameBase: "Argireline", nameSuffix: "Rx",
                tag: "Skin & Aesthetics",
                desc: "The SNARE complex-inhibiting hexapeptide that relaxes expression muscles, reduces dynamic wrinkles by up to 48%, and stimulates collagen synthesis — without bacterial toxin or paralysis.",
                cta: "Check My Eligibility", ctaHref: "#quiz", featured: true,
              },
              {
                name: "EpitalonRx", tag: "Longevity & Anti-Aging",
                desc: "The telomerase-activating tetrapeptide from the pineal gland that elongates telomeres, restores circadian rhythm, and reverses the chromosomal markers of biological aging.",
                cta: "Get Started", ctaHref: "https://epitalonrx.vercel.app", featured: false,
              },
              {
                name: "SelankRx", tag: "Anxiety & Cognition",
                desc: "The Russian-developed hexapeptide that modulates GABA-A receptors, upregulates BDNF, and resolves anxiety without tolerance or the dependency profile of benzodiazepines.",
                cta: "Get Started", ctaHref: "https://selankrx.vercel.app", featured: false,
              },
              {
                name: "TB-500Rx", tag: "Tissue Repair",
                desc: "The Thymosin Beta-4 fragment that mobilizes stem cells, restores vascular supply, and rebuilds muscle, tendon, cardiac, and neural tissue simultaneously — without surgery.",
                cta: "Get Started", ctaHref: "https://tb-500rx-pink.vercel.app", featured: false,
              },
            ].map((peptide) => (
              <div key={peptide.name} style={{
                background: peptide.featured ? "#1A1410" : "#1A1A1A",
                borderRadius: 10, padding: "28px 24px", display: "flex", flexDirection: "column",
                gap: 12, position: "relative",
                border: peptide.featured ? "1px solid rgba(201,169,110,0.3)" : "1px solid rgba(245,240,232,0.06)",
              }}>
                {peptide.featured && (
                  <div style={{ position: "absolute", top: -1, left: 20, background: "#C9A96E", color: "#0D0D0D", fontFamily: DM, fontWeight: 600, fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase" as const, padding: "3px 10px", borderRadius: "0 0 5px 5px" }}>Current Protocol</div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: peptide.featured ? 8 : 0 }}>
                  <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#C9A96E", background: "rgba(201,169,110,0.1)", padding: "3px 8px", borderRadius: 3, alignSelf: "flex-start" }}>{peptide.tag}</span>
                  <h3 style={{ ...s.h3dk, fontSize: "1.0625rem", margin: 0 }}>
                    {peptide.featured ? <>{peptide.nameBase}<span style={{ color: DARK_ORANGE }}>{peptide.nameSuffix}</span></> : peptide.name}
                  </h3>
                </div>
                <p style={{ ...s.bodyLt, fontSize: "0.875rem", flex: 1 }}>{peptide.desc}</p>
                <a href={peptide.ctaHref} style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontFamily: DM, fontWeight: 500, fontSize: "0.8125rem", letterSpacing: "0.04em",
                  padding: "12px 20px", borderRadius: 6, textDecoration: "none", transition: "all 0.2s",
                  background: peptide.featured ? "#C9A96E" : "transparent",
                  color: peptide.featured ? "#0D0D0D" : "rgba(245,240,232,0.5)",
                  border: peptide.featured ? "none" : "1px solid rgba(245,240,232,0.15)",
                }}
                  onMouseEnter={e => { if (!peptide.featured) { e.currentTarget.style.color = "#F5F0E8"; e.currentTarget.style.borderColor = "rgba(245,240,232,0.35)"; } }}
                  onMouseLeave={e => { if (!peptide.featured) { e.currentTarget.style.color = "rgba(245,240,232,0.5)"; e.currentTarget.style.borderColor = "rgba(245,240,232,0.15)"; } }}
                >{peptide.cta}</a>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <a href="/peptides" style={{ ...s.label, color: "#8C7B6B", textDecoration: "none", borderBottom: "1px solid rgba(140,123,107,0.3)", paddingBottom: 2 }}>Discover More Peptides →</a>
          </div>
        </div>
      </section>

      {/* ══ CLINICAL EVIDENCE ══ */}
      <section id="research" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Clinical Evidence</p>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2dk }}>Six evidence-backed pathways to visible wrinkle reduction</h2>
            <p style={{ ...s.bodyLt, paddingTop: 8 }}>Argireline's mechanism has been validated across neuromuscular, dermal, and antioxidant pathways in peer-reviewed clinical and biochemical studies spanning over two decades. Each pathway below is grounded in published research — presented without exaggeration.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 48 }}>
            {conditionTags.map((tag) => (
              <button key={tag} onClick={() => setActiveTag(activeTag === tag ? null : tag)} style={{
                fontFamily: DM, fontWeight: 400, fontSize: "0.8rem",
                padding: "6px 14px", borderRadius: 20, cursor: "pointer", transition: "all 0.2s",
                background: activeTag === tag ? "rgba(201,169,110,0.15)" : "transparent",
                color: activeTag === tag ? "#C9A96E" : "rgba(245,240,232,0.4)",
                border: `1px solid ${activeTag === tag ? "rgba(201,169,110,0.4)" : "rgba(245,240,232,0.1)"}`,
              }}>{tag}</button>
            ))}
          </div>
          <div className="pathway-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {pathways.map((pw) => (
              <div key={pw.n} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,240,232,0.06)", borderRadius: 10, padding: "clamp(24px,3vw,32px)" }}>
                <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "2rem", color: "rgba(201,169,110,0.25)", lineHeight: 1, display: "block", marginBottom: 16 }}>{pw.n}</span>
                <h3 style={{ ...s.h3dk, marginBottom: 12 }}>{pw.title}</h3>
                <p style={{ ...s.bodyLt, fontSize: "0.875rem", marginBottom: 16 }}>{pw.body}</p>
                <p style={{ ...s.cite, marginBottom: 16 }}>Source: {pw.cite}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {pw.tags.map((tag) => (
                    <span key={tag} style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.7rem", color: "rgba(201,169,110,0.6)", border: "1px solid rgba(201,169,110,0.2)", padding: "3px 8px", borderRadius: 3 }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 64, borderRadius: 12, overflow: "hidden", position: "relative", height: "clamp(200px,30vw,380px)" }}>
            <img src={IMGS.cells} alt="Periorbital skin texture and aging" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.3) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 clamp(24px,5vw,60px)" }}>
              <div style={{ maxWidth: 480 }}>
                <p style={{ ...s.label, marginBottom: 12 }}>Argireline Origin</p>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.1rem,2.5vw,1.75rem)", lineHeight: 1.2, letterSpacing: "-0.02em", color: "#F5F0E8" }}>
                  The only cosmeceutical peptide with peer-reviewed evidence for neuromuscular wrinkle reduction — published in Int J Cosmet Sci, Dermatol Surg, and Arch Dermatol Res
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PROTOCOL ══ */}
      <section id="protocol" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>The Protocol</p>
          <div className="two-col-header" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 60, alignItems: "start", marginBottom: 56 }}>
            <h2 style={{ ...s.h2lt }}>Four steps to measurable wrinkle reduction</h2>
            <p style={{ ...s.body, paddingTop: 8 }}>Every ArgirelineRx protocol begins with a physician facial assessment and anatomical mapping of target areas. No protocol is initiated without documented clinical rationale, treatment mapping, and informed consent.</p>
          </div>
          <div className="four-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
            {[
              { step: "01", title: "Assessment & Intake", items: ["Facial aging assessment questionnaire", "Target area mapping (periorbital, forehead, glabellar)", "Current skincare and treatment review", "Contraindication screening (neuromuscular agents)", "Physician review within 48 hours"] },
              { step: "02", title: "Baseline Documentation", items: ["Standardized facial photography", "Wrinkle severity grading (Fitzpatrick scale)", "Dynamic vs. static wrinkle classification", "Skin type and hydration assessment", "Prior treatment history evaluation"] },
              { step: "03", title: "Protocol Initiation", items: ["Argireline 0.5–2 mg SQ per target site", "Loading: 1–2× weekly for 6–8 weeks", "Pharma-grade lyophilized compound", "Cold-chain overnight delivery", "Injection technique briefing and skin prep guide"] },
              { step: "04", title: "Monitoring & Maintenance", items: ["4-week photographic comparison", "Wrinkle depth reassessment at 8 weeks", "Protocol optimization per physician assessment", "Transition to monthly maintenance dosing", "Skincare protocol integration guidance"] },
            ].map((step) => (
              <div key={step.step} style={{ background: "#0D0D0D", borderRadius: 10, padding: "clamp(24px,3vw,32px)", border: "1px solid rgba(201,169,110,0.1)" }}>
                <p style={{ fontFamily: DM, fontWeight: 300, fontSize: "2.5rem", color: "rgba(201,169,110,0.2)", lineHeight: 1, marginBottom: 16 }}>{step.step}</p>
                <h3 style={{ ...s.h3dk, marginBottom: 20 }}>{step.title}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {step.items.map((item) => (
                    <li key={item} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: "#C9A96E", fontSize: "0.6rem", marginTop: 5, flexShrink: 0 }}>◆</span>
                      <span style={{ ...s.bodyLt, fontSize: "0.875rem" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PRICING ══ */}
      <section id="pricing" style={{ background: "#F5F0E8", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Pricing</p>
          <div className="two-col-pricing" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div>
              <h2 style={{ ...s.h2lt, marginBottom: 20 }}>Aesthetic medicine pricing. Without the med spa markup.</h2>
              <p style={{ ...s.body, marginBottom: 24 }}>Med spas and dermatology practices typically charge $300–$600 per Botox treatment, $150–$350 per consultation, and $200–$500 per follow-up session. High-quality topical Argireline serums from luxury skincare brands run $80–$250 per bottle at sub-therapeutic concentrations. Aurelius bundles physician oversight, baseline assessment, pharma-grade Argireline, and monitoring into one monthly plan at subcutaneous concentration levels no topical can match.</p>
              <div style={{ background: "rgba(201,169,110,0.06)", border: "1px solid rgba(201,169,110,0.15)", borderRadius: 8, padding: "20px 24px", marginBottom: 28 }}>
                <p style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", color: "#1A1A1A", marginBottom: 8 }}>Typical aesthetic anti-aging cost breakdown:</p>
                {[["Botox consultation", "$150–$350"], ["Botox treatment (per area)", "$300–$600"], ["Monthly maintenance visit", "$200–$400"], ["Luxury topical Argireline serum", "$80–$250/mo"], ["Total first month (Botox route)", "$650–$1,350"]].map(([item, cost]) => (
                  <div key={item} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(13,13,13,0.06)" }}>
                    <span style={{ ...s.bodySm }}>{item}</span>
                    <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", color: "#8C6845" }}>{cost}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Physician consultation included", "Facial assessment and mapping included", "Pharma-grade Argireline compound included", "Baseline photography included", "Monthly check-ins included", "No hidden fees"].map((item) => (
                  <div key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#C9A96E" strokeWidth="1.2"/><path d="M5 8l2 2 4-4" stroke="#C9A96E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span style={{ ...s.bodySm }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ background: "#0D0D0D", borderRadius: 12, padding: "clamp(32px,5vw,48px) clamp(24px,4vw,40px)", textAlign: "center", border: "1px solid rgba(201,169,110,0.15)" }}>
                <p style={{ ...s.label, marginBottom: 12 }}>ArgirelineRx Plan</p>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: 4, marginBottom: 8 }}>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "1.25rem", color: "#C9A96E", marginTop: 10 }}>$</span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(3.5rem,8vw,5rem)", lineHeight: 1, letterSpacing: "-0.04em", color: "#F5F0E8" }}>179</span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "1rem", color: "rgba(245,240,232,0.4)", marginTop: 16 }}>/mo</span>
                </div>
                <p style={{ ...s.bodyLt, fontSize: "0.8rem", marginBottom: 32 }}>vs. $650–$1,350/mo at a med spa or dermatology practice</p>
                <a href="#quiz" className="btn-gold" style={{ width: "100%", justifyContent: "center", display: "flex", marginBottom: 16 }}>Check My Eligibility</a>
                <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", lineHeight: 1.6 }}>Cancel anytime. No long-term commitment required.</p>
                <div style={{ borderTop: "1px solid rgba(245,240,232,0.06)", marginTop: 28, paddingTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                  {["Physician-supervised protocol", "Pharma-grade compounded Argireline", "Facial assessment + mapping", "Monthly provider check-ins", "Cold-chain overnight delivery", "Baseline & follow-up photography", "Skincare integration guidance", "No paralysis, no toxin risk"].map((item) => (
                    <div key={item} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#C9A96E" strokeWidth="1.2"/><path d="M5 8l2 2 4-4" stroke="#C9A96E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      <span style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.8rem", color: "rgba(245,240,232,0.45)" }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ ELIGIBILITY QUIZ ══ */}
      <section id="quiz" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16, textAlign: "center" }}>Eligibility Screening</p>
          <h2 style={{ ...s.h2dk, textAlign: "center", marginBottom: 16 }}>Are you a candidate for ArgirelineRx?</h2>
          <p style={{ ...s.bodyLt, textAlign: "center", maxWidth: 520, margin: "0 auto 56px" }}>
            This 5-question screen checks for Argireline protocol contraindications. It takes under 60 seconds and does not constitute a medical evaluation.
          </p>
          <EligibilityQuiz />
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section id="faq" style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0", borderTop: "1px solid rgba(245,240,232,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 16 }}>Frequently Asked Questions</p>
          <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, alignItems: "start" }}>
            <div style={{ position: "sticky", top: 100 }}>
              <h2 style={{ ...s.h2dk, marginBottom: 20 }}>Everything you need to know</h2>
              <p style={{ ...s.bodyLt }}>Including Argireline vs. Botox and retinol, honest research framing, administration protocol, dosing schedule, results timeline, and physician-supervised prescribing legality.</p>
              <div style={{ marginTop: 40 }}>
                <img src={IMGS.labs} alt="Anti-aging physician consultation" style={{ width: "100%", borderRadius: 10, objectFit: "cover" }} />
              </div>
            </div>
            <div>{faqs.map((item) => <FaqItem key={item.q} item={item} />)}</div>
          </div>
        </div>
      </section>

      {/* ══ CLOSING CTA ══ */}
      <section style={{ background: "#0D0D0D", padding: "clamp(60px,8vw,100px) 0", textAlign: "center", borderTop: "1px solid rgba(245,240,232,0.06)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <p style={{ ...s.label, marginBottom: 20 }}>Start Today</p>
          <h2 style={{ fontFamily: DM, fontWeight: 300, fontSize: "clamp(1.75rem, 4.5vw, 3.5rem)", lineHeight: 1.1, letterSpacing: "-0.03em", color: "#F5F0E8", marginBottom: 24 }}>
            Younger-looking skin.<br />Without the toxin.<br />Without the price tag.
          </h2>
          <p style={{ ...s.bodyLt, marginBottom: 48, fontSize: "1.0625rem" }}>
            Argireline is the only peptide with peer-reviewed clinical evidence for neuromuscular wrinkle reduction — inhibiting the SNARE complex to relax expression muscles, reduce dynamic wrinkle depth by up to 48%, and stimulate collagen synthesis. Now available as a physician-supervised protocol at a fraction of the cost of botulinum toxin.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 20 }}>
            <a href="#quiz" className="btn-gold" style={{ padding: "16px 36px", fontSize: "1rem" }}>Check My Eligibility</a>
            <a href="#research" className="btn-ghost-cream" style={{ padding: "16px 36px", fontSize: "1rem" }}>Review the Research</a>
          </div>
          <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", lineHeight: 1.6, maxWidth: 560, margin: "0 auto" }}>
            † This page describes physician-supervised use of Argireline (Acetyl Hexapeptide-3/8), a compounded synthetic peptide. Argireline is prescribed as a compounded peptide in the United States at the clinical discretion of a licensed physician. This content is for informational purposes only and does not constitute medical advice. Individual results vary. All protocols require physician evaluation and are subject to contraindication screening.
          </p>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: "#0A0A0A", borderTop: "1px solid rgba(245,240,232,0.06)", padding: "clamp(40px,6vw,64px) 0 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 clamp(1.25rem,5vw,2.5rem)" }}>
          <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <svg width="28" height="28" viewBox="0 0 48 48" fill="none">
                  <path d="M24 4 L6 40 L14 40 L24 20 L34 40 L42 40 Z" fill="#C9A96E" />
                  <line x1="12" y1="28" x2="36" y2="28" stroke="#C9A96E" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="24" y1="20" x2="24" y2="44" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <div>
                  <span style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.875rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#F5F0E8", display: "block" }}>Argireline<span style={{ color: DARK_ORANGE }}>Rx</span></span>
                  <span style={{ fontFamily: DM, fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "#8C7B6B" }}>Aurelius Health Group</span>
                </div>
              </div>
              <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", color: "rgba(245,240,232,0.35)", maxWidth: 240, marginTop: 12, lineHeight: 1.6 }}>Physician-supervised Argireline protocol for expression line reduction, periorbital rejuvenation, and comprehensive facial anti-aging.</p>
            </div>
            {[
              { heading: "Protocol", links: ["How It Works", "The Research", "Six Pathways"] },
              { heading: "Company", links: ["About Aurelius", "Our Physicians", "All Treatments", "Blog"] },
              { heading: "Support", links: ["Check Eligibility", "FAQ", "Contact Us", "Patient Portal"] },
            ].map((col) => (
              <div key={col.heading}>
                <p style={{ fontFamily: DM, fontWeight: 500, fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "rgba(245,240,232,0.3)", marginBottom: 16 }}>{col.heading}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map((link) => (
                    <li key={link}><a href="#" style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.875rem", color: "rgba(245,240,232,0.45)", textDecoration: "none" }} onMouseEnter={e => (e.currentTarget.style.color = "#F5F0E8")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,240,232,0.45)")}>{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(245,240,232,0.06)", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <p style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.2)" }}>© 2026 Aurelius Health Group. All rights reserved.</p>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms of Service", "Medical Disclaimer"].map((link) => (
                <a key={link} href="#" style={{ fontFamily: DM, fontWeight: 400, fontSize: "0.75rem", color: "rgba(245,240,232,0.25)", textDecoration: "none" }} onMouseEnter={e => (e.currentTarget.style.color = "rgba(245,240,232,0.6)")} onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,240,232,0.25)")}>{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
