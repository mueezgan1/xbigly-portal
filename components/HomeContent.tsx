"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Issue = {
  title: string;
  description: string;
  section: string;
  href: string;
};

const ISSUES: Issue[] = [
  {
    title: "VPN setup and troubleshooting",
    description: "Request access and install FortiClient VPN, or fix a connection issue.",
    section: "IT Support",
    href: "/it-support",
  },
  {
    title: "Reset my password",
    description: "Self-service reset for your domain account, or a ticket for SAP/app-specific logins.",
    section: "IT Support",
    href: "/it-support",
  },
  {
    title: "Day-1 onboarding checklist",
    description: "What to expect before and during your first day — equipment, access, and walkthroughs.",
    section: "Self-Onboarding",
    href: "/self-onboarding",
  },
  {
    title: "Fingerprint registration",
    description: "Door access (Jirason) and canteen access (Mocca) — two separate enrollments.",
    section: "Self-Onboarding",
    href: "/self-onboarding",
  },
  {
    title: "Request app access",
    description: "Get access to Jira, Miro, Figma, or other tools tied to your role.",
    section: "App Access",
    href: "/app-access",
  },
  {
    title: "Contractor account setup",
    description: "No employee number yet? Here's how contractors get set up.",
    section: "IT Support",
    href: "/it-support",
  },
];

export default function HomeContent({ userEmail }: { userEmail: string }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const filtered = ISSUES.filter((issue) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      issue.title.toLowerCase().includes(q) ||
      issue.description.toLowerCase().includes(q) ||
      issue.section.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>How can we help, {userEmail.split("@")[0]}?</h1>
        <p style={styles.heroSub}>Search common issues, or browse by section above.</p>
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>&#128269;</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “VPN”, “fingerprint”, or “app access”…"
            style={styles.searchInput}
          />
        </div>
      </div>

      <main style={styles.main}>
        <div style={styles.sectionHeading}>
          <h2 style={styles.sectionTitle}>Most frequent issues</h2>
          <span style={styles.resultCount}>
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div style={styles.empty}>No issues match that search.</div>
        ) : (
          <div style={styles.grid}>
            {filtered.map((issue) => (
              <div key={issue.title} style={styles.card}>
                <span style={styles.badge}>{issue.section}</span>
                <h3 style={styles.cardTitle}>{issue.title}</h3>
                <p style={styles.cardDesc}>{issue.description}</p>
                <button
                  style={styles.cardButton}
                  onClick={() => router.push(issue.href)}
                >
                  Go to {issue.section} →
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    padding: "48px 32px 40px",
    textAlign: "center",
    background: "linear-gradient(180deg, #163C36 0%, #275C54 130%)",
    color: "#fff",
  },
  heroTitle: {
    fontSize: 30,
    marginBottom: 8,
    fontWeight: 600,
    textTransform: "capitalize",
  },
  heroSub: {
    margin: "0 0 24px",
    color: "rgba(255,255,255,0.8)",
    fontSize: 14.5,
  },
  searchWrap: {
    maxWidth: 560,
    margin: "0 auto",
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: 18,
    top: "50%",
    transform: "translateY(-50%)",
    color: "#55606C",
    fontSize: 15,
  },
  searchInput: {
    width: "100%",
    padding: "15px 18px 15px 46px",
    fontSize: 14.5,
    borderRadius: 10,
    border: "none",
    outline: "none",
    fontFamily: "inherit",
    boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
  },
  main: {
    maxWidth: 1040,
    margin: "0 auto",
    padding: "48px 32px 20px",
  },
  sectionHeading: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 21,
  },
  resultCount: {
    fontSize: 13,
    color: "#55606C",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
  },
  card: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  badge: {
    fontSize: 11,
    fontWeight: 600,
    color: "#275C54",
    background: "#E6EFEC",
    padding: "3px 9px",
    borderRadius: 20,
    textTransform: "uppercase",
    letterSpacing: "0.03em",
    width: "fit-content",
  },
  cardTitle: {
    fontSize: 15,
    marginTop: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: "#55606C",
    lineHeight: 1.5,
    flexGrow: 1,
    margin: 0,
  },
  cardButton: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: 600,
    padding: "10px 14px",
    borderRadius: 8,
    border: "1px solid #275C54",
    background: "transparent",
    color: "#275C54",
    cursor: "pointer",
    textAlign: "left",
  },
  empty: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#55606C",
    fontSize: 14,
  },
};
