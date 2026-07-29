"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LifeBuoy,
  UserPlus,
  KeyRound,
  Bug,
  ArrowRight,
  Search,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type Issue = {
  title: string;
  description: string;
  section: string;
  href: string;
};

type Section = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

const SECTIONS: Section[] = [
  {
    label: "IT Support",
    description: "VPN, passwords, printers, and everyday tech issues.",
    href: "/it-support",
    icon: LifeBuoy,
  },
  {
    label: "Self-Onboarding",
    description: "Day-1 checklist, equipment, and fingerprint enrollment.",
    href: "/self-onboarding",
    icon: UserPlus,
  },
  {
    label: "App Access",
    description: "Request access to Jira, Miro, Figma, and other tools.",
    href: "/app-access",
    icon: KeyRound,
  },
  {
    label: "Bug Logging",
    description: "Report a problem with a customer-facing app or system.",
    href: "/bug-logging",
    icon: Bug,
  },
];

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

const SECTION_COLORS: Record<string, { fg: string; bg: string }> = {
  "IT Support": { fg: "#275C54", bg: "#E6EFEC" },
  "Self-Onboarding": { fg: "#B5731F", bg: "#FBF0DE" },
  "App Access": { fg: "#2B5D8C", bg: "#E7EEF5" },
  "Bug Logging": { fg: "#9A3B3B", bg: "#F5E8E8" },
};

export default function HomeContent() {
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
      {/* Hero */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>How can we help</h1>
        <p style={styles.heroSub}>
          Search common issues, or jump straight to a section below.
        </p>
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>
            <Search size={16} strokeWidth={2} />
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “VPN”, “fingerprint”, or “app access”…"
            style={styles.searchInput}
            className="search-input"
          />
        </div>
      </div>

      <main style={styles.main}>
        {/* New-hire callout */}
        <div style={styles.callout}>
          <div style={styles.calloutIcon}>
            <Sparkles size={18} strokeWidth={2} />
          </div>
          <div style={styles.calloutText}>
            <strong>First day at Xbigly?</strong>{" "}
            Start with the Self-Onboarding checklist — equipment, access,
            and fingerprint enrollment all in one place.
          </div>
          <button
            style={styles.calloutButton}
            className="hover-btn"
            onClick={() => router.push("/self-onboarding")}
          >
            Start here →
          </button>
        </div>

        {/* Browse by section */}
        <div style={styles.sectionHeading}>
          <h2 style={styles.sectionTitle}>Browse by section</h2>
        </div>
        <div style={{ ...styles.grid, ...styles.sectionGrid }} className="responsive-grid">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <div
                key={section.label}
                style={styles.sectionCard}
                className="hover-card"
                role="button"
                tabIndex={0}
                onClick={() => router.push(section.href)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") router.push(section.href);
                }}
              >
                <div style={styles.sectionIconWrap}>
                  <Icon size={20} strokeWidth={2} />
                </div>
                <h3 style={styles.sectionCardTitle}>{section.label}</h3>
                <p style={styles.sectionCardDesc}>{section.description}</p>
                <span style={styles.sectionCardLink}>
                  Open <ArrowRight size={13} strokeWidth={2.5} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Most frequent issues */}
        <div style={{ ...styles.sectionHeading, marginTop: 44 }}>
          <h2 style={styles.sectionTitle}>Most frequent issues</h2>
          <span style={styles.resultCount}>
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div style={styles.empty}>
            No issues match that search. Try a section above instead.
          </div>
        ) : (
          <div style={styles.grid} className="responsive-grid">
            {filtered.map((issue) => {
              const color = SECTION_COLORS[issue.section] ?? {
                fg: "#275C54",
                bg: "#E6EFEC",
              };
              return (
                <div
                  key={issue.title}
                  style={styles.card}
                  className="hover-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => router.push(issue.href)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") router.push(issue.href);
                  }}
                >
                  <span style={{ ...styles.badge, color: color.fg, background: color.bg }}>
                    {issue.section}
                  </span>
                  <h3 style={styles.cardTitle}>{issue.title}</h3>
                  <p style={styles.cardDesc}>{issue.description}</p>
                  <span style={styles.cardLink}>
                    Go to {issue.section} <ArrowRight size={13} strokeWidth={2.5} />
                  </span>
                </div>
              );
            })}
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
    display: "flex",
    alignItems: "center",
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
    padding: "40px 32px 20px",
  },
  callout: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    background: "#FBF0DE",
    border: "1px solid #EFD9AE",
    borderRadius: 10,
    padding: "16px 18px",
    marginBottom: 40,
    flexWrap: "wrap",
  },
  calloutIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    background: "#D98E2E",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  calloutText: {
    fontSize: 13.5,
    color: "#4A3A20",
    lineHeight: 1.5,
    flex: "1 1 260px",
  },
  calloutButton: {
    fontSize: 13,
    fontWeight: 600,
    padding: "10px 16px",
    borderRadius: 8,
    border: "1px solid #D98E2E",
    background: "transparent",
    color: "#B5731F",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  sectionHeading: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    marginBottom: 16,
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
  sectionGrid: {
    gridTemplateColumns: "repeat(4, 1fr)",
  },
  sectionCard: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: 20,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  sectionIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    background: "#E6EFEC",
    color: "#275C54",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  sectionCardTitle: {
    fontSize: 15,
  },
  sectionCardDesc: {
    fontSize: 12.5,
    color: "#55606C",
    lineHeight: 1.5,
    flexGrow: 1,
    margin: 0,
  },
  sectionCardLink: {
    marginTop: 8,
    fontSize: 12.5,
    fontWeight: 600,
    color: "#275C54",
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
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
  cardLink: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: 600,
    color: "#275C54",
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
  },
  empty: {
    textAlign: "center",
    padding: "40px 20px",
    color: "#55606C",
    fontSize: 14,
  },
};
