"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./shell.module.css";

const links = [
  { href: "/dashboard", label: "Overview", icon: "▦" },
  { href: "/dashboard/projects", label: "Projects", icon: "◇" },
  { href: "/dashboard/tasks", label: "My tasks", icon: "✓" },
  { href: "/dashboard/team", label: "Team", icon: "♙" },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/">
          <span className={styles.brandMark}>W</span>
          <span>Workrum</span>
        </Link>
        <nav aria-label="Dashboard navigation">
          <span className={styles.navLabel}>Workspace</span>
          {links.map((link) => (
            <Link
              className={pathname === link.href ? styles.active : undefined}
              href={link.href}
              key={link.href}
            >
              <i>{link.icon}</i>{link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.avatar}>AK</div>
          <div><b>Alex Kim</b><span>Northstar Studio</span></div>
        </div>
      </aside>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
