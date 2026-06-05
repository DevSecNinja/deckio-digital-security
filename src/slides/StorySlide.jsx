import { BottomBar, Slide } from "@deckio/deck-engine";
import useReveal from "../hooks/useReveal";
import styles from "./StorySlide.module.css";

const steps = [
  {
    icon: "🚪",
    analogy: "A house with no door is open to anyone—they can simply walk in.",
    concept: "No security baseline",
    mapping: "Without basic controls, attackers stroll straight into your data.",
  },
  {
    icon: "🔒",
    analogy: "So you fit a door with a lock. Now not just anyone gets inside.",
    concept: "Access control",
    mapping: "A locked front door is your first deliberate barrier.",
  },
  {
    icon: "🔑",
    analogy: "To unlock it you need a key—your identity. It takes a little more effort.",
    concept: "Identity & authentication",
    mapping: "Each person proves who they are before being let in.",
  },
  {
    icon: "🪪",
    analogy: "Before the door opens, a camera checks your face—confirming the key is really in the right hands.",
    concept: "Multi-factor authentication (MFA)",
    mapping: "Even a stolen key is useless without verifying who holds it.",
  },
  {
    icon: "📹",
    analogy: "Police warn that burglars are active. You add cameras and a fence, watch the feed, and call them when you spot trouble.",
    concept: "Antivirus & EDR",
    mapping: "You detect threats on your devices—but you have to react manually.",
  },
  {
    icon: "🚨",
    analogy: "You can't watch the screens all day. So threats are detected and stopped automatically, everywhere at once.",
    concept: "XDR",
    mapping: "Burglars are caught and blocked across every domain—around the clock.",
  },
];

export default function StorySlide({ index }) {
  const visibleCount = useReveal(index, steps.length);
  const r = (g) =>
    `${styles.revealGroup} ${visibleCount >= g ? styles.revealed : ""}`;
  const part = (g) =>
    `${styles.part} ${visibleCount >= g ? styles.partOn : ""}`;
  const onlyAt = (g) =>
    `${styles.part} ${visibleCount === g ? styles.partOn : ""}`;

  return (
    <Slide index={index} className={styles.story}>
      <div className={styles.angularPanel} />
      <div className={styles.topLine} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>A Story for the Board</p>
          <h2>Securing your house, one layer at a time</h2>
          <p className={styles.subtitle}>
            Security can feel abstract. So picture a house—and watch it gain a
            new defense with every click, all to protect what matters most inside.
          </p>
        </div>

        <div className={styles.layout}>
          <figure className={styles.stage}>
            <svg
              className={styles.house}
              viewBox="0 0 340 320"
              role="img"
              aria-label="A house gaining security layers"
            >
              {/* ── Base house (always present) ── */}
              <line className={styles.ground} x1="24" y1="272" x2="316" y2="272" />
              <rect className={styles.wall} x="100" y="158" width="140" height="114" />
              <polygon className={styles.roof} points="84,160 170,102 256,160" />
              {/* open doorway (a dark opening) */}
              <rect className={styles.doorway} x="151" y="210" width="38" height="62" />
              {/* the safe with the crown jewels, cutaway inside the house */}
              <g>
                <rect className={styles.safeBody} x="108" y="228" width="40" height="44" rx="3" />
                <rect className={styles.safeInset} x="113" y="233" width="30" height="34" rx="2" />
                {/* crown jewel */}
                <polygon className={styles.jewel} points="123,244 129,250 123,256 117,250" />
                {/* dial */}
                <circle className={styles.icoAccent} cx="139" cy="250" r="4" />
                <line className={styles.icoAccent} x1="139" y1="250" x2="139" y2="245" />
                <line className={styles.icoAccent} x1="139" y1="250" x2="143" y2="252" />
              </g>

              {/* ── 1 · No door: an intruder walks right in ── */}
              <g className={onlyAt(1)}>
                <circle className={styles.danger} cx="210" cy="224" r="5" />
                <line className={styles.danger} x1="210" y1="229" x2="210" y2="245" />
                <line className={styles.danger} x1="210" y1="233" x2="204" y2="239" />
                <line className={styles.danger} x1="210" y1="233" x2="216" y2="239" />
                <line className={styles.danger} x1="210" y1="245" x2="205" y2="258" />
                <line className={styles.danger} x1="210" y1="245" x2="215" y2="258" />
                {/* walking-in arrow toward the open doorway */}
                <line className={styles.dangerDash} x1="200" y1="242" x2="193" y2="242" />
                <polyline className={styles.dangerDash} points="197,239 193,242 197,245" />
              </g>

              {/* ── 2 · A door with a lock ── */}
              <g className={part(2)}>
                <rect className={styles.door} x="151" y="210" width="38" height="62" rx="2" />
                <circle className={styles.icoFill} cx="183" cy="242" r="2.5" />
                {/* padlock */}
                <rect className={styles.lockBody} x="162" y="236" width="16" height="13" rx="2" />
                <path className={styles.ico} d="M165,236 v-3 a5,5 0 0 1 10,0 v3" />
                <circle className={styles.icoFill} cx="170" cy="242" r="1.6" />
              </g>

              {/* ── 3 · The key (your identity) ── */}
              <g className={part(3)}>
                <circle className={styles.icoAccent} cx="206" cy="240" r="6" />
                <circle className={styles.icoAccent} cx="206" cy="240" r="2" />
                <line className={styles.icoAccent} x1="212" y1="240" x2="226" y2="240" />
                <line className={styles.icoAccent} x1="220" y1="240" x2="220" y2="245" />
                <line className={styles.icoAccent} x1="225" y1="240" x2="225" y2="246" />
              </g>

              {/* ── 4 · MFA: a face-verification reader by the door ── */}
              <g className={part(4)}>
                {/* scan-frame corner brackets */}
                <polyline className={styles.icoAccent} points="202,206 198,206 198,210" />
                <polyline className={styles.icoAccent} points="216,206 220,206 220,210" />
                <polyline className={styles.icoAccent} points="202,230 198,230 198,226" />
                <polyline className={styles.icoAccent} points="216,230 220,230 220,226" />
                {/* face */}
                <circle className={styles.icoAccent} cx="209" cy="218" r="6" />
                <circle className={styles.icoFill} cx="207" cy="216" r="0.9" />
                <circle className={styles.icoFill} cx="211" cy="216" r="0.9" />
                <path className={styles.icoAccent} d="M206,220 q3,2.5 6,0" />
              </g>

              {/* ── 5 · Cameras & fence ── */}
              <g className={part(5)}>
                {/* CCTV camera under the eave */}
                <rect className={styles.ico} x="124" y="166" width="17" height="9" rx="1.5" />
                <circle className={styles.icoFill} cx="124" cy="170" r="2.2" />
                <line className={styles.ico} x1="136" y1="166" x2="136" y2="160" />
                <line className={styles.ico} x1="132" y1="160" x2="141" y2="160" />
                {/* fence rails */}
                <line className={styles.fence} x1="46" y1="256" x2="294" y2="256" />
                <line className={styles.fence} x1="46" y1="266" x2="294" y2="266" />
                {/* fence pickets, with a gate gap in front of the door */}
                {[54, 70, 86, 102, 118, 134, 150, 190, 206, 222, 238, 254, 270, 286].map((x) => (
                  <line
                    key={x}
                    className={styles.fence}
                    x1={x}
                    y1="250"
                    x2={x}
                    y2="272"
                  />
                ))}
              </g>

              {/* ── 6 · XDR: burglar detected, alarm raised, threat stopped ── */}
              <g className={part(6)}>
                {/* protective dome over everything */}
                <ellipse
                  className={styles.dome}
                  cx="170"
                  cy="196"
                  rx="148"
                  ry="108"
                />
                {/* alarm bell ringing on the house */}
                <path
                  className={styles.danger}
                  d="M164,92 c0,-6 1,-9 6,-9 c5,0 6,3 6,9 c0,2 1,3 2,4 h-16 c1,-1 2,-2 2,-4 z"
                />
                <line className={styles.danger} x1="170" y1="79" x2="170" y2="83" />
                <circle className={styles.dangerFill} cx="170" cy="99" r="1.8" />
                <path className={styles.dangerThin} d="M158,84 a8,8 0 0 0 0,12" />
                <path className={styles.dangerThin} d="M182,84 a8,8 0 0 1 0,12" />
                {/* burglar stopped outside the fence */}
                <g>
                  <path className={styles.threat} d="M293,228 h14" />
                  <circle className={styles.threat} cx="300" cy="232" r="5" />
                  <line className={styles.threat} x1="300" y1="237" x2="300" y2="252" />
                  <line className={styles.threat} x1="300" y1="241" x2="294" y2="247" />
                  <line className={styles.threat} x1="300" y1="241" x2="306" y2="247" />
                  <line className={styles.threat} x1="300" y1="252" x2="295" y2="264" />
                  <line className={styles.threat} x1="300" y1="252" x2="305" y2="264" />
                  {/* red cross: detected & blocked */}
                  <line className={styles.cross} x1="289" y1="222" x2="311" y2="266" />
                  <line className={styles.cross} x1="311" y1="222" x2="289" y2="266" />
                </g>
              </g>
            </svg>
            <figcaption className={styles.caption}>
              Inside the safe: the <strong>crown jewels</strong>—sensitive data,
              family photos, the passports that protect you from identity fraud.
            </figcaption>
          </figure>

          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.concept} className={`${styles.step} ${r(i + 1)}`}>
                <span className={styles.stepIcon} aria-hidden="true">
                  {s.icon}
                </span>
                <div className={styles.stepContent}>
                  <p className={styles.analogy}>{s.analogy}</p>
                  <p className={styles.concept}>
                    <span className={styles.conceptLabel}>{s.concept}</span>
                    <span className={styles.mapping}>{s.mapping}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <BottomBar text="Digital Security for Nonprofit Leaders" />
    </Slide>
  );
}
