import styles from "../pages.module.css";

const projects = [
  { name: "Website launch", organization: "Northstar Studio", status: "In progress", progress: 68, color: "#16867a", due: "Jan 12" },
  { name: "Mobile app refresh", organization: "Northstar Studio", status: "In progress", progress: 42, color: "#111111", due: "Jan 24" },
  { name: "Customer research", organization: "Acme Labs", status: "Completed", progress: 100, color: "#63b9ad", due: "Dec 20" },
  { name: "Brand guidelines", organization: "Northstar Studio", status: "Planning", progress: 18, color: "#16867a", due: "Feb 08" },
];

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div><p>Northstar Studio</p><h1>Projects</h1></div>
        <button className={styles.primaryButton}>+ New project</button>
      </header>
      <div className={styles.toolbar}><button>All projects</button><button>In progress</button><button>Completed</button></div>
      <section className={styles.projectGrid}>
        {projects.map((project) => (
          <article className={styles.projectCard} key={project.name}>
            <div className={styles.projectCardHeader}>
              <div className={styles.projectIcon} style={{ backgroundColor: project.color }}>{project.name.charAt(0)}</div>
              <span>•••</span>
            </div>
            <h2>{project.name}</h2>
            <p>{project.organization}</p>
            <div className={styles.cardMeta}><span>{project.status}</span><strong>{project.progress}%</strong></div>
            <div className={styles.progress}><i style={{ width: `${project.progress}%`, backgroundColor: project.color }} /></div>
            <div className={styles.cardMeta}><span>Due</span><strong>{project.due}</strong></div>
          </article>
        ))}
      </section>
    </main>
  );
}
