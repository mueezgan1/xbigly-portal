/*"use client";

import { useState } from "react";
import {
  Server,
  Globe2,
  Code2,
  KeyRound,
  ShieldAlert,
  GraduationCap,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type LinkItem = {
  label: string;
  href: string;
  note?: string;
  truncated?: boolean;
};

type CodeItem = {
  label: string;
  value: string;
  note?: string;
};

type Group = {
  id: string;
  title: string;
  icon: LucideIcon;
  intro?: string;
  links?: LinkItem[];
  codes?: CodeItem[];
};

const GROUPS: Group[] = [
  {
    id: "commerce",
    title: "SAP Commerce Cloud",
    icon: Server,
    links: [
      {
        label: "Swagger — SAP Commerce Cloud (Dev environment)",
        href: "https://api.c556f1bm62-dischemph1-s1-public.model-t.cc.commerce.ondemand.com/occ/v2/swagger-ui/index.html",
        note: "Standard SAP APIs plus custom Dis-Chem APIs. Test with baseSiteId = dischem.",
        truncated: true,
      },
      {
        label: "SAP Commerce OCC API documentation",
        href: "https://help.sap.com/doc/ab7bf5127abb4c67a55df4ea67507511/2205.26/en-US/index.html",
      },
      {
        label: "SAP Commerce OCC API documentation (v2)",
        href: "https://help.sap.com/docs/SAP_COMMERCE/c5613bd3cc9942efb74d017b40eb0892/18caa4b5c32c4bcf8b38c6260c0",
        truncated: true,
      },
      {
        label: "SAP Commerce Cloud architecture",
        href: "https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD/20125f0eca6340dba918bda360e3cdfa/8b5588d8",
        truncated: true,
      },
      {
        label: "OCC customer buying process scenarios",
        href: "https://help.sap.com/docs/SAP_COMMERCE_CLOUD_PUBLIC_CLOUD/3476714bba0b4cb9b3eb58c270e44439/8b9e95cf",
        note: "Step-by-step call sequences for completing a given buying scenario.",
        truncated: true,
      },
      {
        label: "Storefront (Spartacus) — Dev",
        href: "https://commercedev.dischem.co.za",
        note: "Use the browser inspector here to trace how Spartacus calls the OCC APIs.",
      },
    ],
  },
  {
    id: "cdc",
    title: "SAP Customer Data Cloud (CDC)",
    icon: Globe2,
    links: [
      {
        label: "SAP Customer Data Cloud API documentation",
        href: "https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/4130b2b870b21014",
        truncated: true,
      },
      {
        label: "CDC authentication flow via OpenID Connect (OIDC)",
        href: "https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/fb66c55073654c2b",
        truncated: true,
      },
      {
        label: "CDC DEV — Central Login Page",
        href: "https://dev.identity.dischemlogin.co.za/d187e17a-ef09-4400-87bd-441b5a46702d.CDC.DisChemCDC-1.0.0/index.html",
        note: "Registration and login journey. Use the browser inspector to trace calls to the CDC APIs.",
      },
      {
        label: "Working code examples",
        href: "https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/4180080e70b21014",
        truncated: true,
      },
      {
        label: "Mobile SDK",
        href: "https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/4165be7470b21014",
        truncated: true,
      },
      {
        label: "Mobile SDK (additional reference)",
        href: "https://help.sap.com/docs/SAP_CUSTOMER_DATA_CLOUD/8b8d6fffe113457094a17701f63e3d6a/417c512270b21014",
        truncated: true,
      },
    ],
    codes: [
      {
        label: "OIDC discovery endpoint (Dev environment)",
        value:
          "https://cdc.dev.identity.dischemlogin.co.za/oidc/op/v1.0/4_QYfRiag2T-ruOyRn0yfcMg/.well-known/openid-configuration",
      },
      {
        label: "CDC Dev API key",
        value: "4_QYfRiag2T-ruOyRn0yfcMg",
        note: "Dev environment only — do not reuse in production or share outside the team.",
      },
    ],
  },
  {
    id: "training",
    title: "SAP Commerce Training",
    icon: GraduationCap,
    links: [
      {
        label: "1. Understanding the Purpose of SAP Commerce Cloud, its Components and User Roles",
        href: "https://learning.sap.com/learning-journeys/understanding-the-purpose-of-sap-commerce-cloud-its-components-and-user-roles",
      },
      {
        label: "2. Introducing SAP Commerce Cloud Composable Storefront",
        href: "https://microlearning.opensap.com/playlist/dedicated/178318381/1_sokuy66v/1_byncj8az",
      },
      {
        label: "3. Exploring the Technical Essentials of SAP Commerce Cloud",
        href: "https://learning.sap.com/learning-journeys/explore-the-technical-essentials-of-sap-commerce-cloud",
      },
      {
        label: "4. Expanding upon Technical Essentials of SAP Commerce Cloud",
        href: "https://learning.sap.com/learning-journeys/expand-upon-technical-essentials-of-sap-commerce-cloud",
      },
      {
        label: "5. Mastering the Technical Essentials of SAP Commerce Cloud",
        href: "https://learning.sap.com/learning-journeys/master-the-technical-essentials-of-sap-commerce-cloud",
      },
    ],
  },
];

export default function DevResources() {
  return (
    <main style={styles.main}>
      <div style={styles.headerRow}>
        <div style={styles.headerIcon}>
          <Code2 size={22} color="#163C36" />
        </div>
        <div>
          <h1 style={styles.title}>Developer Resources</h1>
          <p style={styles.desc}>
            API documentation, dev environments, and training for SAP Commerce
            Cloud and SAP Customer Data Cloud (CDC).
          </p>
        </div>
      </div>

      <div style={styles.warning}>
        <ShieldAlert size={16} color="#B5731F" />
        <span>
          These are Dev-environment links and credentials. Don&apos;t use them
          in production, and don&apos;t share the API key outside the team.
        </span>
      </div>

      {GROUPS.map((group) => (
        <section key={group.id} style={styles.section}>
          <div style={styles.sectionHeading}>
            <group.icon size={18} color="#275C54" />
            <h2 style={styles.sectionTitle}>{group.title}</h2>
          </div>

          {group.links && (
            <ul style={styles.linkList}>
              {group.links.map((item) => (
                <li key={item.label} style={styles.linkItem}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.linkAnchor}
                  >
                    <span>{item.label}</span>
                    <ExternalLink size={13} strokeWidth={2.5} />
                  </a>
                  {item.note && <p style={styles.linkNote}>{item.note}</p>}
                  {item.truncated && (
                    <p style={styles.truncatedNote}>
                      This URL was truncated in the source doc — verify it
                      resolves, or update it with the full link.
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {group.codes && (
            <div style={styles.codeGrid}>
              {group.codes.map((code) => (
                <CodeRow key={code.label} {...code} />
              ))}
            </div>
          )}
        </section>
      ))}
    </main>
  );
}

function CodeRow({ label, value, note }: CodeItem) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard not available — ignore
    }
  }

  return (
    <div style={styles.codeRow}>
      <div style={styles.codeRowHeader}>
        <span style={styles.codeLabel}>
          <KeyRound size={13} /> {label}
        </span>
        <button style={styles.copyButton} onClick={handleCopy} aria-label={`Copy ${label}`}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <code style={styles.codeValue}>{value}</code>
      {note && <p style={styles.linkNote}>{note}</p>}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "56px 32px 80px",
    color: "#11241F",
  },
  headerRow: { display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 18 },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    background: "#E6EFEC",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: { fontSize: 28, marginBottom: 6, fontWeight: 700, letterSpacing: "-0.02em" },
  desc: { color: "#55606C", fontSize: 14.5, lineHeight: 1.6, margin: 0, maxWidth: 640 },
  warning: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "#FBF0DE",
    border: "1px solid #EFD9AE",
    borderRadius: 10,
    padding: "12px 16px",
    fontSize: 13,
    color: "#7A5A22",
    marginBottom: 36,
  },
  section: { marginBottom: 36 },
  sectionHeading: { display: "flex", alignItems: "center", gap: 8, marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: 700 },
  linkList: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 },
  linkItem: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: "12px 16px",
  },
  linkAnchor: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    fontSize: 13.5,
    fontWeight: 600,
    color: "#163C36",
    textDecoration: "none",
  },
  linkNote: { fontSize: 12.5, color: "#55606C", margin: "6px 0 0", lineHeight: 1.5 },
  truncatedNote: {
    fontSize: 11.5,
    color: "#B5731F",
    margin: "6px 0 0",
    fontStyle: "italic",
  },
  codeGrid: { display: "flex", flexDirection: "column", gap: 12 },
  codeRow: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: "12px 16px",
  },
  codeRowHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  codeLabel: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#163C36" },
  copyButton: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12,
    fontWeight: 600,
    color: "#275C54",
    background: "#E6EFEC",
    border: "none",
    borderRadius: 999,
    padding: "5px 11px",
    cursor: "pointer",
  },
  codeValue: {
    display: "block",
    fontSize: 12.5,
    background: "#F6F7F9",
    border: "1px solid #E1E5EA",
    borderRadius: 6,
    padding: "8px 10px",
    wordBreak: "break-all",
    color: "#11241F",
  },
};
*/