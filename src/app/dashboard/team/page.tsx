import styles from "../pages.module.css";

const members = [
  { name: "Alex Kim", email: "alex@northstar.co", initials: "AK", role: "Owner" },
  { name: "Jordan Davis", email: "jordan@northstar.co", initials: "JD", role: "Admin" },
  { name: "Morgan Smith", email: "morgan@northstar.co", initials: "MS", role: "Member" },
  { name: "Taylor Reed", email: "taylor@northstar.co", initials: "TR", role: "Member" },
];

export default function TeamPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div><p>Northstar Studio</p><h1>Team</h1></div>
        <button className={styles.primaryButton}>+ Invite member</button>
      </header>
      <section className={styles.teamGrid}>
        {members.map((member) => (
          <article className={styles.memberCard} key={member.email}>
            <div className={styles.memberAvatar}>{member.initials}</div>
            <div><h2>{member.name}</h2><p>{member.email}</p></div>
            <span className={styles.role}>{member.role}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
