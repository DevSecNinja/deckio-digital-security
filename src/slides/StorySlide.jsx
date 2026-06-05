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
    analogy: "So you fit a lock on the door. Now not just anyone gets inside.",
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

  return (
    <Slide index={index} className={styles.story}>
      <div className={styles.angularPanel} />
      <div className={styles.topLine} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>A Story for the Board</p>
          <h2>Securing your house, one layer at a time</h2>
          <p className={styles.subtitle}>
            Security can feel abstract. So picture a house—and everything you do
            to keep what matters most safe inside it.
          </p>
        </div>

        <div className={styles.layout}>
          <aside className={styles.vault} aria-label="What you are protecting">
            <span className={styles.vaultIcon} aria-hidden="true">
              🔐
            </span>
            <span className={styles.jewels} aria-hidden="true">
              💎
            </span>
            <strong className={styles.vaultTitle}>The crown jewels</strong>
            <p className={styles.vaultDetail}>
              The safe holds what you can&rsquo;t replace—sensitive data, family
              photos, the passports that protect you from identity fraud.
            </p>
            <p className={styles.vaultNote}>Everything else exists to guard this.</p>
          </aside>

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
