import styles from "../pages.module.css";

const tasks = [
  { title: "Finalize landing page copy", project: "Website launch", due: "Today", initials: "AK" },
  { title: "Review onboarding prototype", project: "Mobile app refresh", due: "Tomorrow", initials: "JD" },
  { title: "Share research summary", project: "Customer research", due: "Dec 28", initials: "MS" },
  { title: "Prepare design handoff", project: "Brand guidelines", due: "Jan 3", initials: "AK" },
];

export default function TasksPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div><p>My workspace</p><h1>My tasks</h1></div>
        <button className={styles.primaryButton}>+ New task</button>
      </header>
      <div className={styles.toolbar}><button>All tasks</button><button>To do</button><button>In progress</button><button>Completed</button></div>
      <section className={styles.taskTable}>
        {tasks.map((task) => (
          <article className={styles.taskRow} key={task.title}>
            <button className={styles.check} aria-label={`Complete ${task.title}`} />
            <div className={styles.taskTitle}><b>{task.title}</b><span>Assigned to you</span></div>
            <span className={styles.taskProject}>{task.project}</span>
            <span className={styles.taskDue}>{task.due}</span>
            <b className={styles.initials}>{task.initials}</b>
          </article>
        ))}
      </section>
    </main>
  );
}
