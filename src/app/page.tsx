import Link from "next/link";
import styles from "./page.module.css";

const features = [
  {
    number: "01",
    title: "One place for every project",
    description:
      "Plan work, organize priorities, and keep project updates visible to the people who need them.",
  },
  {
    number: "02",
    title: "Built for separate teams",
    description:
      "Each organization has its own projects and members, so teams can collaborate without mixing workspaces.",
  },
  {
    number: "03",
    title: "Clear ownership",
    description:
      "Assign tasks, track progress, and make responsibilities easy to understand from kickoff to completion.",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <nav className={styles.nav} aria-label="Primary navigation">
        <Link className={styles.brand} href="/">
          <span className={styles.brandMark} aria-hidden="true">
            PM
          </span>
          <span>Workrum</span>
        </Link>
        <div className={styles.navLinks}>
          <Link href="#platform">Platform</Link>
          <Link href="#features">Features</Link>
          <Link className={styles.loginLink} href="/auth/login">
            Log in
          </Link>
        </div>
      </nav>

      <section className={styles.hero} id="platform">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Multi-team project management</p>
          <h1>
            Keep every team
            <span> moving forward.</span>
          </h1>
          <p className={styles.heroText}>
            Workrum gives organizations one focused workspace for projects,
            tasks, and team ownership—without compromising the boundaries
            between tenants.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/auth/login">
              Get started
              <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.secondaryAction} href="#features">
              See how it works
            </Link>
          </div>
        </div>

        <div className={styles.visual} aria-label="Project workspace preview">
          <div className={styles.windowBar}>
            <div className={styles.windowDots}>
              <i />
              <i />
              <i />
            </div>
            <span>Website launch</span>
          </div>
          <div className={styles.workspace}>
            <aside>
              <b>Workrum</b>
              <span className={styles.activeSide}>Overview</span>
              <span>Projects</span>
              <span>Team</span>
            </aside>
            <div className={styles.board}>
              <div className={styles.boardHeader}>
                <div>
                  <small>PROJECT</small>
                  <h2>Website launch</h2>
                </div>
                <div className={styles.avatars}>AK <span>JD</span></div>
              </div>
              <div className={styles.progress}>
                <div>
                  <span>Project progress</span>
                  <strong>68%</strong>
                </div>
                <div className={styles.progressTrack}>
                  <i />
                </div>
              </div>
              <div className={styles.taskList}>
                <div><i className={styles.done}>✓</i><span>Finalize brand direction</span><b>Done</b></div>
                <div><i /><span>Build landing page</span><b className={styles.inProgress}>In progress</b></div>
                <div><i /><span>Prepare launch campaign</span><b>To do</b></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features} id="features">
        <div className={styles.featuresIntro}>
          <p className={styles.eyebrow}>Built for clarity</p>
          <h2>Less coordination overhead. More meaningful progress.</h2>
        </div>
        <div className={styles.featureGrid}>
          {features.map((feature) => (
            <article key={feature.number}>
              <span>{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
