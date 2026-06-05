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
    icon: "🛡️",
    analogy: "You add a second key. More effort, but it keeps the wrong people out.",
    concept: "Multi-factor authentication (MFA)",
    mapping: "A stolen password alone is no longer enough.",
  },
  {
    icon: "📹",
    analogy: "Police warn that burglars are active. You add cameras and a fence, watch the feed, and call them when you spot trouble.",
    concept: "Antivirus & EDR",
    mapping: "You detect threats on your devices—but you have to react manually.",
  },
  {
    icon: "🤖",
    analogy: "You can't watch the screens all day. So detection and response run automatically, everywhere at once.",
    concept: "XDR",
    mapping: "Threats are caught and contained across every domain—around the clock.",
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
              <line className={styles.ground} x1="22" y1="272" x2="318" y2="272" />
              <polygon className={styles.roof} points="84,154 170,94 256,154" />
              <rect className={styles.wall} x="98" y="152" width="144" height="120" />
              {/* open doorway (a dark opening) */}
              <rect className={styles.doorway} x="150" y="206" width="40" height="66" />
              {/* the safe with the crown jewels, cutaway inside the house */}
              <g>
                <rect className={styles.safeBody} x="106" y="226" width="42" height="44" rx="3" />
                <rect className={styles.safeInset} x="112" y="232" width="30" height="32" rx="2" />
                {/* crown jewel */}
                <polygon className={styles.jewel} points="123,240 129,246 123,252 117,246" />
                {/* dial */}
                <circle className={styles.icoAccent} cx="139" cy="246" r="4" />
                <line className={styles.icoAccent} x1="139" y1="246" x2="139" y2="241" />
                <line className={styles.icoAccent} x1="139" y1="246" x2="143" y2="248" />
              </g>

              {/* ── 1 · No door: an intruder walks right in ── */}
              <g className={onlyAt(1)}>
                <circle className={styles.danger} cx="208" cy="224" r="5" />
                <line className={styles.danger} x1="208" y1="229" x2="208" y2="245" />
                <line className={styles.danger} x1="208" y1="233" x2="202" y2="239" />
                <line className={styles.danger} x1="208" y1="233" x2="214" y2="239" />
                <line className={styles.danger} x1="208" y1="245" x2="203" y2="258" />
                <line className={styles.danger} x1="208" y1="245" x2="213" y2="258" />
                {/* walking-in arrow toward the open doorway */}
                <line className={styles.dangerDash} x1="198" y1="242" x2="192" y2="242" />
                <polyline className={styles.dangerDash} points="196,239 192,242 196,245" />
              </g>

              {/* ── 2 · A door with a lock ── */}
              <g className={part(2)}>
                <rect className={styles.door} x="150" y="206" width="40" height="66" rx="2" />
                <circle className={styles.icoFill} cx="184" cy="240" r="2.5" />
                {/* padlock */}
                <rect className={styles.lockBody} x="162" y="234" width="16" height="13" rx="2" />
                <path className={styles.ico} d="M165,234 v-3 a5,5 0 0 1 10,0 v3" />
                <circle className={styles.icoFill} cx="170" cy="240" r="1.6" />
              </g>

              {/* ── 3 · The key (your identity) ── */}
              <g className={part(3)}>
                <circle className={styles.icoAccent} cx="206" cy="236" r="6" />
                <circle className={styles.icoAccent} cx="206" cy="236" r="2" />
                <line className={styles.icoAccent} x1="212" y1="236" x2="226" y2="236" />
                <line className={styles.icoAccent} x1="220" y1="236" x2="220" y2="241" />
                <line className={styles.icoAccent} x1="225" y1="236" x2="225" y2="242" />
              </g>

              {/* ── 4 · MFA: a second factor badge ── */}
              <g className={part(4)}>
                <path
                  className={styles.shield}
                  d="M170,160 L181,164 L181,174 C181,183 170,188 170,188 C170,188 159,183 159,174 L159,164 Z"
                />
                <polyline className={styles.icoAccent} points="165,173 169,177 175,170" />
              </g>

              {/* ── 5 · Cameras & fence ── */}
              <g className={part(5)}>
                {/* CCTV camera under the eave */}
                <rect className={styles.ico} x="200" y="160" width="17" height="9" rx="1.5" />
                <circle className={styles.icoFill} cx="218" cy="164" r="2.2" />
                <line className={styles.ico} x1="205" y1="160" x2="205" y2="154" />
                <line className={styles.ico} x1="201" y1="154" x2="210" y2="154" />
                {/* fence rails */}
                <line className={styles.fence} x1="44" y1="254" x2="296" y2="254" />
                <line className={styles.fence} x1="44" y1="265" x2="296" y2="265" />
                {/* fence pickets, with a gate gap in front of the door */}
                {[52, 68, 84, 100, 116, 132, 148, 196, 212, 228, 244, 260, 276, 292].map((x) => (
                  <line
                    key={x}
                    className={styles.fence}
                    x1={x}
                    y1="248"
                    x2={x}
                    y2="272"
                  />
                ))}
              </g>

              {/* ── 6 · XDR: automatic protective dome ── */}
              <g className={part(6)}>
                <ellipse
                  className={styles.dome}
                  cx="170"
                  cy="192"
                  rx="146"
                  ry="110"
                />
                {/* radar / signal at the apex */}
                <circle className={styles.icoFill} cx="170" cy="88" r="2.5" />
                <path className={styles.icoAccent} d="M161,84 A11,11 0 0 1 179,84" />
                <path className={styles.icoAccent} d="M156,79 A18,18 0 0 1 184,79" />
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
