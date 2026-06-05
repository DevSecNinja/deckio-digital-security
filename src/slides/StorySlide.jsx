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
              <line className={styles.ground} x1="10" y1="272" x2="330" y2="272" />
              <polygon className={styles.roof} points="52,154 170,66 288,154" />
              <rect className={styles.wall} x="94" y="154" width="152" height="118" />
              {/* open doorway (a dark opening) */}
              <rect className={styles.doorway} x="150" y="210" width="40" height="62" />
              {/* the safe with the crown jewels, inside the house */}
              <g>
                <rect className={styles.safe} x="106" y="214" width="40" height="40" rx="4" />
                <circle className={styles.safeDial} cx="139" cy="234" r="3.5" />
                <text className={styles.glyph} x="113" y="241" fontSize="17">
                  💎
                </text>
              </g>

              {/* ── 1 · No door: an intruder walks right in ── */}
              <g className={onlyAt(1)}>
                <text className={styles.glyph} x="204" y="252" fontSize="26">
                  🚶
                </text>
                <line className={styles.intrudePath} x1="200" y1="242" x2="172" y2="242" />
              </g>

              {/* ── 2 · A door with a lock ── */}
              <g className={part(2)}>
                <rect className={styles.door} x="150" y="210" width="40" height="62" rx="2" />
                <circle className={styles.knob} cx="183" cy="242" r="2.5" />
                <text className={styles.glyph} x="156" y="240" fontSize="13">
                  🔒
                </text>
              </g>

              {/* ── 3 · The key (your identity) ── */}
              <g className={part(3)}>
                <text className={styles.glyph} x="200" y="240" fontSize="22">
                  🔑
                </text>
              </g>

              {/* ── 4 · MFA: a second factor badge ── */}
              <g className={part(4)}>
                <text className={styles.glyph} x="158" y="206" fontSize="16">
                  🛡️
                </text>
              </g>

              {/* ── 5 · Cameras & fence ── */}
              <g className={part(5)}>
                <text className={styles.glyph} x="206" y="150" fontSize="15">
                  📹
                </text>
                {/* fence rails */}
                <line className={styles.fence} x1="36" y1="252" x2="304" y2="252" />
                <line className={styles.fence} x1="36" y1="264" x2="304" y2="264" />
                {/* fence pickets */}
                {[44, 70, 96, 244, 270, 296].map((x) => (
                  <line
                    key={x}
                    className={styles.fence}
                    x1={x}
                    y1="244"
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
                  cy="188"
                  rx="158"
                  ry="124"
                />
                <text className={styles.glyph} x="160" y="58" fontSize="18">
                  📡
                </text>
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
