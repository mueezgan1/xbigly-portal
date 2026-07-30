"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "IT Support", href: "/it-support" },
  { label: "Self-Onboarding", href: "/self-onboarding" },
  { label: "Access", href: "/app-access" },
  { label: "Bug Logging", href: "/bug-logging"},
  //{ label: "Dev Resources", href: "/dev-resources" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div style={styles.topbar}>
      <Link href="/" style={styles.brand}>
        <img src="/logo.png" alt="Xbigly Labs" style={styles.logoImg} />
        <span style={styles.brandDivider} />
        Helpdesk
      </Link>
      <nav style={styles.nav}>
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                ...styles.navLink,
                color: isActive ? "#fff" : "rgba(255,255,255,0.85)",
                borderBottomColor: isActive ? "#D98E2E" : "transparent",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  topbar: {
    background: "#163C36",
    color: "#fff",
    padding: "14px 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 40,
    flexWrap: "wrap",
    gap: 12,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: 18,
    textDecoration: "none",
  },
  logoImg: {
    height: 34,
    width: "auto",
    display: "block",
  },
  brandDivider: {
    width: 1,
    height: 22,
    background: "rgba(255,255,255,0.25)",
  },
  nav: {
    display: "flex",
    gap: 22,
    fontSize: 14,
    fontWeight: 500,
    flexWrap: "wrap",
    justifyContent: "flex-end",
  },
  navLink: {
    textDecoration: "none",
    paddingBottom: 3,
    borderBottom: "2px solid transparent",
    transition: "border-color 0.15s ease, color 0.15s ease",
  },
};
