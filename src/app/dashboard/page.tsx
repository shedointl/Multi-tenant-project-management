import Link from "next/link";
import styles from "./page.module.css";

const projects = [
  { name: "Website launch", organization: "Northstar Studio", progress: 68, status: "In progress", color: "#16867a" },
  { name: "Mobile app refresh", organization: "Northstar Studio", progress: 42, status: "In progress", color: "#111111" },
  { name: "Customer research", organization: "Acme Labs", progress: 100, status: "Completed", color: "#63b9ad" },
];

const tasks = [
  { title: "Finalize landing page copy", project: "Website launch", due: "Today", initials: "AK" },
  { title: "Review onboarding prototype", project: "Mobile app refresh", due: "Tomorrow", initials: "JD" },
  { title: "Share research summary", project: "Customer research", due: "Dec 28", initials: "MS" },
];

export default function DashboardPage() {
  return (
    <main className={styles.main}>
        <header className={styles.topbar}>
          <div>
            <p>Northstar Studio</p>
            <h1>Good morning, Alex</h1>
          </div>
          <div className={styles.topActions}>
            <button aria-label="Notifications">○</button>
            <button className={styles.newProject}>+ New project</button>
          </div>
        </header>

        <section className={styles.stats} aria-label="Workspace summary">
          <article><span>Active projects</span><strong>8</strong><small>2 due this week</small></article>
          <article><span>Tasks in progress</span><strong>24</strong><small>6 assigned to you</small></article>
          <article><span>Completed</span><strong>17</strong><small>This month</small></article>
        </section>

        <section className={styles.contentGrid}>
          <div className={styles.projectsSection}>
            <div className={styles.sectionHeading}>
              <h2>Projects</h2>
              <Link href="/dashboard/projects">View all →</Link>
            </div>
            <div className={styles.projectGrid}>
              {projects.map((project) => (
                <article className={styles.projectCard} key={project.name}>
                  <div className={styles.projectIcon} style={{ backgroundColor: project.color }}>
                    {project.name.charAt(0)}
                  </div>
                  <p>{project.organization}</p>
                  <h3>{project.name}</h3>
                  <div className={styles.cardStatus}><span>{project.status}</span><strong>{project.progress}%</strong></div>
                  <div className={styles.progress}><i style={{ width: `${project.progress}%`, backgroundColor: project.color }} /></div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.tasksSection}>
            <div className={styles.sectionHeading}>
              <h2>My tasks</h2>
              <Link href="/dashboard/tasks">View all →</Link>
            </div>
            <div className={styles.taskList}>
              {tasks.map((task) => (
                <article key={task.title}>
                  <button aria-label={`Complete ${task.title}`} />
                  <div>
                    <h3>{task.title}</h3>
                    <p>{task.project}</p>
                  </div>
                  <span>{task.due}</span>
                  <b>{task.initials}</b>
                </article>
              ))}
            </div>
          </div>
        </section>
    </main>
  );
}
