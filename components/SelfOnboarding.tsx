"use client";

import { useEffect, useMemo, useState } from "react";
import {
  KeyRound,
  LayoutGrid,
  Mail,
  Cloud,
  MessagesSquare,
  Wifi,
  Server,
  Receipt,
  Printer,
  LifeBuoy,
  Flame,
  Briefcase,
  Globe,
  ShieldAlert,
  UserCog,
  Lock,
  ClipboardCheck,
  Fingerprint,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  ExternalLink,
  Monitor,
  Laptop,
  type LucideIcon,
} from "lucide-react";

type Step = { text: string };

type OSVariant = {
  os: "Windows" | "MacBook";
  icon: LucideIcon;
  steps: Step[];
};

type LinkItem = { label: string; href: string };

type Contact = { name: string; role: string; email: string; phone: string };

type TableData = { headers: string[]; rows: string[][] };

type Phase = {
  id: string;
  number: number;
  title: string;
  icon: LucideIcon;
  summary: string;
  note?: string;
  steps?: Step[];
  osVariants?: OSVariant[];
  subGuide?: { title: string; note?: string; phases: { title: string; steps: Step[] }[] };
  table?: TableData;
  links?: LinkItem[];
  contacts?: Contact[];
  noTrack?: boolean; // not a checkable task (e.g. contacts list)
};

type Group = {
  id: string;
  title: string;
  icon: LucideIcon;
  phases: Phase[];
};

const GROUPS: Group[] = [
  {
    id: "day-one",
    title: "Day 1: Get Logged In",
    icon: KeyRound,
    phases: [
      {
        id: "login-password",
        number: 1,
        title: "Your login password",
        icon: KeyRound,
        summary: "Log in for the first time with your default password.",
        steps: [
          { text: "MacBook users: log in with Changeitnow@[employeeno] — use your exact employee number, e.g. Changeitnow@123." },
          { text: "Windows users: log in with Changeitnow@2026." },
          { text: "Set up Outlook next (see the next step below) before doing anything else." },
          { text: "Need an Apple ID? Create one using your Xbigly Labs email address." },
        ],
      },
      {
        id: "tools-overview",
        number: 2,
        title: "Collaboration tools overview",
        icon: LayoutGrid,
        summary: "You'll be set up with 6 core tools — set up Outlook first.",
        steps: [
          { text: "You'll be set up with 6 core tools: Outlook, Teams, Miro, Claude or ChatGPT, Confluence, and Jira." },
          { text: "Set up Outlook first — once it's active, check your inbox for invite emails to activate the other 5 tools." },
        ],
      },
      {
        id: "setup-outlook",
        number: 3,
        title: "Setting up Outlook",
        icon: Mail,
        summary: "Add your account, sign in, and set up MFA.",
        steps: [
          { text: "Open Outlook, click Add Account, enter your company email address, and click Next." },
          { text: "Enter your full company email address and the temporary password sent to you via email, then click Sign In." },
          { text: "Download Microsoft Authenticator on your phone (App Store / Google Play) if you don't have it already." },
          { text: "Scan the QR code shown on your screen using the Authenticator app (or set up MFA using your contact number instead)." },
          { text: "In Authenticator, tap Scan QR code or Verified IDs and aim your phone at the QR code on your laptop screen." },
          { text: "Your laptop will show a 2-digit number — type that number into the Authenticator app and click Verify." },
          { text: "Set a new Microsoft 365 password (12+ characters, mix of letters, numbers & symbols). This is used for Outlook, Teams, SharePoint & OneDrive." },
          { text: "Don't use this password to unlock your laptop unless it's specifically set up to match." },
        ],
      },
    ],
  },
  {
    id: "files-collab",
    title: "Files & Collaboration",
    icon: Cloud,
    phases: [
      {
        id: "onedrive-sharepoint",
        number: 4,
        title: "File storage — OneDrive vs. SharePoint",
        icon: Cloud,
        summary: "Know which one to use so nothing gets lost when someone leaves.",
        steps: [
          { text: "Use SharePoint for: team/project/department files, final or approved documents, content that must remain if someone leaves, and policies/SOPs/reference materials." },
          { text: "Use OneDrive for: draft or personal files, and work in progress you're doing alone — move it to SharePoint once finalized." },
          { text: "Don't store final team documents in OneDrive." },
          { text: "Don't use OneDrive links as long-term team storage." },
          { text: "Don't email attachments — share a link instead." },
        ],
      },
      {
        id: "setup-teams",
        number: 5,
        title: "Setting up Teams",
        icon: MessagesSquare,
        summary: "Find your team, check your phone system, confirm your 6 tools.",
        steps: [
          { text: "Open Teams and sign in with your company email. Check that you're part of the 'Biglyverse' Team." },
          { text: "Click See all Channels, check General for office updates, and check Shared for files shared with you. All IT files live under Helpdesk and Support." },
          { text: "Set up Call2Teams: open the Calls (phone icon) section and confirm you can see the Keypad. If it's visible, Call2Teams is enabled. If not, report it to IT." },
          { text: "Confirm all 6 tools are active — check your inbox for invite emails (Teams, Miro, ChatGPT/Claude, Confluence, Jira) and activate each one. Message IT on Teams if any invite is missing." },
        ],
      },
    ],
  },
  {
    id: "network-access",
    title: "Network & System Access",
    icon: Server,
    phases: [
      {
        id: "vpn",
        number: 6,
        title: "FortiClient VPN",
        icon: Wifi,
        note: "Required when accessing the intranet or working from home. Microsoft applications do not need VPN access.",
        summary: "Connect via SAML login, or set up the connection from scratch.",
        steps: [
          { text: "Already configured? Click SAML Login and sign in with your Microsoft 365 credentials." },
          { text: "Not configured yet? Open FortiClient and start a New VPN Connection." },
          { text: "Enter Connection Name: Dischem SSL." },
          { text: "Enter Remote Gateway: vpn.dischem.co.za, and set Customize Port to 4436." },
          { text: "Enable \"Single Sign On (SSO) for VPN Tunnel\", then click Save." },
          { text: "Click Connect → SAML Login. Once connected, the button changes to Disconnect, confirming you're on the network." },
        ],
      },
      {
        id: "sap-access",
        number: 7,
        title: "SAP access",
        icon: Server,
        note: "Only if your role requires it — SAP access is not automatic, you must request it.",
        summary: "Log a HEAT call to request access to the SAP system you need.",
        steps: [
          { text: "Log a HEAT call under SAP Services." },
          { text: "Complete the SAP User Request Form." },
          { text: "Select the target SAP system you need access to." },
          { text: "Send the HEAT call to system_administrators@dischem.co.za." },
        ],
        subGuide: {
          title: "Need SAP GUI installed on your machine?",
          note: "Windows only — follow this once your SAP access has been granted.",
          phases: [
            {
              title: "Phase 1: Install SAP GUI",
              steps: [
                { text: "Go to the New SAP GUI V8.0 folder via the MS Teams/SharePoint link shared with you, and download the installer file." },
                { text: "Inside the folder, find the application named \"gui800_06_1-80006342 (1)\" and double-click it to run." },
                { text: "On the landing page, leave the three pre-ticked options as they are, then click Next." },
                { text: "On the next screen, click Next — the install location is set automatically." },
                { text: "Wait for the installer to finish. Once complete, you'll be prompted to reboot — go ahead and reboot." },
                { text: "After rebooting, open SAP GUI to confirm it installed (no connections yet is expected), then close it for now." },
              ],
            },
            {
              title: "Phase 2: Add your SAP connections",
              steps: [
                { text: "Return to the same SAP GUI V8.0 folder used in Phase 1." },
                { text: "Open the \"SAP Connection files\" folder." },
                { text: "Copy these two files: SAPUILandscape and SAPUILandscapeGlobal." },
                { text: "Press Windows key + R, type Appdata, and click OK to open your Appdata folder (make sure you're signed into Windows with your correct profile)." },
                { text: "Navigate to Roaming → SAP → Common, and paste the two copied files in. Select Yes/Replace if prompted to overwrite." },
                { text: "Open SAP GUI — your available connections will now appear automatically. Run the connection you've been given access to." },
              ],
            },
          ],
        },
      },
      {
        id: "concur",
        number: 8,
        title: "Concur (expense claims)",
        icon: Receipt,
        summary: "Request access via HEAT, then submit claims via an emailed sign-in link.",
        steps: [
          { text: "Requesting access: log a HEAT call under SAP Services, complete the SAP User Request Form, select Concur as the system, and send it to the relevant IT team." },
          { text: "Using Concur: sign in via the email link sent to your inbox." },
          { text: "Click Create Expense Claim to submit a claim." },
          { text: "Refer to the internally shared Concur Claim Process link for more detail." },
        ],
      },
    ],
  },
  {
    id: "hardware",
    title: "Hardware Setup",
    icon: Printer,
    phases: [
      {
        id: "printers",
        number: 9,
        title: "Printer installation",
        icon: Printer,
        note: "You can only install printers while in the office, connected to the Office Network Corp WiFi.",
        summary: "Add the Open Area or Café printer by IP address.",
        osVariants: [
          {
            os: "Windows",
            icon: Monitor,
            steps: [
              { text: "Go to Windows Settings → Bluetooth & Devices → Printers & Scanners → Add Device → Add Printer Manually." },
              { text: "Select \"Add a printer using an IP address or hostname\" and click Next." },
              { text: "Set Device type to IPP Device." },
              { text: "Enter the printer IP — Open Area Printer: 10.1.108.211, or Café Printer: 10.1.108.212 — then click Next." },
              { text: "Click Finish. Then open Printer Properties for the new printer and rename it: 10.1.108.211 → Xbigly Labs OP-MFP Printer, or 10.1.108.212 → Xbigly Labs Café-MFP Printer." },
            ],
          },
          {
            os: "MacBook",
            icon: Laptop,
            steps: [
              { text: "Click the Apple menu → System Settings, search for 'Printers & Scanners' in the sidebar, and click the '+' button." },
              { text: "Go to the IP tab, type in the relevant printer's IP address (see the Windows tab for the list), and change the Protocol to AirPrint." },
              { text: "Click Add. After a short setup screen, the printer (\"Xbigly Labs-MFP\") will be ready to use." },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "getting-help",
    title: "Getting Help",
    icon: LifeBuoy,
    phases: [
      {
        id: "jira-incident",
        number: 11,
        title: "Need IT assistance?",
        icon: LifeBuoy,
        summary: "Log a Jira Incident for IT issues and laptop accessories.",
        steps: [
          { text: "Go to the Jira XBL IT Requests form." },
          { text: "Enter an Incident Title and fully describe your issue in the Incident Description." },
          { text: "Attach screenshots showing the problem." },
          { text: "Select the most suitable Category, or choose \"Other\" if none apply, then click Submit." },
        ],
      },
      {
        id: "heat",
        number: 12,
        title: "Using HEAT",
        icon: Flame,
        summary: "For SAP, Concur, equipment & access requests.",
        links: [{ label: "Open HEAT", href: "https://heat.dischem.co.za/HEAT/" }],
        table: {
          headers: ["Request", "When to use it"],
          rows: [
            ["New Computer Equipment Request", "Requesting software with IT approval"],
            ["New Notebook Request", "Only when requesting a new laptop"],
            ["Request for a New E-Mail Account", "Only if you need a new email address"],
            ["Request for Active Directory Access", "Only for new employees using a Windows machine"],
          ],
        },
        steps: [
          { text: "Login URL: https://heat.dischem.co.za/HEAT/ — Username: hqbigly — Password: password." },
          { text: "Always include a clear reason for your request." },
        ],
      },
    ],
  },
  {
    id: "company-systems",
    title: "HR & Company Systems",
    icon: Briefcase,
    phases: [
      {
        id: "success-factors",
        number: 13,
        title: "Success Factors (HR platform)",
        icon: Briefcase,
        summary: "Used for leave, payslips, and personal information.",
        steps: [
          { text: "Click the link to access Success Factors (shared with you separately)." },
          { text: "Username: 00[employee number] — always add two zeros (00) in front of your employee number." },
          { text: "First time logging in? Use Forgot Password." },
          { text: "Need your Company ID? It's dischempty." },
        ],
      },
      {
        id: "intranet",
        number: 14,
        title: "Dischem Intranet",
        icon: Globe,
        summary: "Store info, policies, meeting room calendars, and more.",
        links: [{ label: "Open Intranet", href: "http://192.168.1.20/intranet/" }],
        steps: [
          { text: "Here you'll find: Store Info, Head Office Extension List, IT Policies, Meeting Room Calendars, PCI/POPIA Compliance Policies, HR Policies, and more." },
        ],
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    icon: ShieldAlert,
    phases: [
      {
        id: "phishing",
        number: 15,
        title: "Security awareness — spotting & reporting phishing",
        icon: ShieldAlert,
        summary: "Know the warning signs, and where to report anything suspicious.",
        links: [{ label: "Mimecast Awareness Training", href: "https://login-za.mimecast.com/matfe-access/library/modules" }],
        steps: [
          { text: "Warning signs: an unexpected or unusual sender; urgent requests for passwords, payments, or personal data; suspicious links or attachments; poor spelling/grammar/formatting; offers that sound too good to be true." },
          { text: "If you spot something phishy: don't click any links or open attachments, and don't forward it to colleagues." },
          { text: "Report it immediately to infosecurity@dischem.co.za." },
          { text: "Complete your assigned Mimecast Awareness Training modules within 4 weeks of starting." },
        ],
      },
    ],
  },
  {
    id: "account",
    title: "Account Management",
    icon: Lock,
    phases: [
      {
        id: "change-password",
        number: 17,
        title: "How to change your password",
        icon: Lock,
        summary: "Different steps for Windows and MacBook.",
        osVariants: [
          {
            os: "Windows",
            icon: Monitor,
            steps: [{ text: "Press Ctrl + Alt + Delete, then select Change Password." }],
          },
          {
            os: "MacBook",
            icon: Laptop,
            steps: [
              { text: "Click the Apple menu → System Settings." },
              { text: "In the sidebar, go to Users & Groups." },
              { text: "Find your account name in the list and click the small \"i\" (info icon) next to it." },
              { text: "Select Change Password." },
            ],
          },
        ],
      },
    ],
  },
];

const IT_TEAM: Contact[] = [
  { name: "Sinazo Mqikela", role: "IT Helpdesk Support", email: "Sinazo.Mqikela@xbiglylabs.co.za", phone: "063 789 1111" },
  { name: "Warwick Wiseman", role: "Head of Engineering & Automation", email: "warwick.wiseman@xbiglylabs.co.za", phone: "010 541 3479" },
  { name: "Raymond Kganyago", role: "Support Technician", email: "raymondk@firsttech.co.za", phone: "010 790 4456" },
];

// All trackable phase ids, in display order, used for the overall progress bar.
const TRACKABLE_PHASE_IDS = GROUPS.flatMap((g) => g.phases.filter((p) => !p.noTrack).map((p) => p.id));

const TOTAL_TRACKABLE = TRACKABLE_PHASE_IDS.length + 2; // +2 for the two closing steps below (fingerprint + feedback)

const STORAGE_KEY = "xbigly-onboarding-progress";

export default function SelfOnboarding() {
  const [openPhases, setOpenPhases] = useState<Set<string>>(new Set());
  const [done, setDone] = useState<Set<string>>(new Set());
  const [printerOS, setPrinterOS] = useState<Record<string, "Windows" | "MacBook">>({});
  const [hydrated, setHydrated] = useState(false);

  // Load saved progress once, client-side only.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as string[];
        // One-time hydration from localStorage after mount, deliberately done in
        // an effect (not during render) to avoid an SSR/static-export hydration
        // mismatch between the server-rendered "empty" state and the real saved
        // progress. This is the standard pattern for browser-storage-backed state.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (Array.isArray(saved)) setDone(new Set(saved));
      }
    } catch {
      // localStorage unavailable — progress just won't persist, no big deal
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist whenever it changes (skip the very first render before hydration).
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(done)));
    } catch {
      // ignore
    }
  }, [done, hydrated]);

  function toggleOpen(id: string) {
    setOpenPhases((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleDone(id: string) {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const completedCount = useMemo(
    () => TRACKABLE_PHASE_IDS.filter((id) => done.has(id)).length + (done.has("fingerprint") ? 1 : 0) + (done.has("feedback") ? 1 : 0),
    [done]
  );

  const progressPct = Math.round((completedCount / TOTAL_TRACKABLE) * 100);

  function expandAll() {
    const all = new Set<string>();
    GROUPS.forEach((g) => g.phases.forEach((p) => all.add(p.id)));
    setOpenPhases(all);
  }

  function collapseAll() {
    setOpenPhases(new Set());
  }

  return (
    <main style={styles.main}>
      <div style={styles.headerRow}>
        <div>
          <h1 style={styles.title}>Welcome to Xbigly Labs</h1>
          <p style={styles.desc}>
            Your first-week guide, step by step. Work through each section in
            order — tick off phases as you go, and your progress is saved on
            this device.
          </p>
        </div>
      </div>

      <div style={styles.progressCard}>
        <div style={styles.progressTopRow}>
          <span style={styles.progressLabel}>
            {completedCount} of {TOTAL_TRACKABLE} steps complete
          </span>
          <div style={styles.progressActions}>
            <button style={styles.textButton} onClick={expandAll}>Expand all</button>
            <span style={styles.progressDivider}>·</span>
            <button style={styles.textButton} onClick={collapseAll}>Collapse all</button>
          </div>
        </div>
        <div style={styles.progressTrack}>
          <div style={{ ...styles.progressFill, width: `${progressPct}%` }} />
        </div>
      </div>

      {GROUPS.map((group) => (
        <section key={group.id} style={styles.group}>
          <div style={styles.groupHeading}>
            <group.icon size={17} color="#275C54" />
            <h2 style={styles.groupTitle}>{group.title}</h2>
          </div>

          <div style={styles.phaseList}>
            {group.phases.map((phase) => {
              const isOpen = openPhases.has(phase.id);
              const isDone = done.has(phase.id);
              const selectedOS = printerOS[phase.id] ?? phase.osVariants?.[0]?.os;

              return (
                <div key={phase.id} style={styles.phaseCard}>
                  <button style={styles.phaseHeader} onClick={() => toggleOpen(phase.id)}>
                    <button
                      style={styles.checkBtn}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleDone(phase.id);
                      }}
                      aria-label={isDone ? "Mark as not done" : "Mark as done"}
                    >
                      {isDone ? <CheckCircle2 size={20} color="#163C36" /> : <Circle size={20} color="#C9D6D1" />}
                    </button>
                    <phase.icon size={17} color="#163C36" />
                    <span style={styles.phaseTitleWrap}>
                      <span style={{ ...styles.phaseTitle, textDecoration: isDone ? "line-through" : "none", color: isDone ? "#8A9199" : "#11241F" }}>
                        {phase.title}
                      </span>
                      <span style={styles.phaseSummary}>{phase.summary}</span>
                    </span>
                    {isOpen ? <ChevronUp size={16} color="#8A9199" /> : <ChevronDown size={16} color="#8A9199" />}
                  </button>

                  {isOpen && (
                    <div style={styles.phaseBody}>
                      {phase.note && <div style={styles.noteBox}>{phase.note}</div>}

                      {phase.links && (
                        <div style={styles.linksRow}>
                          {phase.links.map((link) => (
                            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" style={styles.linkPill}>
                              {link.label} <ExternalLink size={12} strokeWidth={2.5} />
                            </a>
                          ))}
                        </div>
                      )}

                      {phase.osVariants && (
                        <div style={styles.osTabs}>
                          {phase.osVariants.map((variant) => (
                            <button
                              key={variant.os}
                              style={{
                                ...styles.osTab,
                                ...(selectedOS === variant.os ? styles.osTabActive : {}),
                              }}
                              onClick={() => setPrinterOS((prev) => ({ ...prev, [phase.id]: variant.os }))}
                            >
                              <variant.icon size={14} /> {variant.os}
                            </button>
                          ))}
                        </div>
                      )}

                      {phase.osVariants
                        ? phase.osVariants
                            .filter((v) => v.os === selectedOS)
                            .map((v) => (
                              <ol key={v.os} style={styles.stepsList}>
                                {v.steps.map((s, i) => (
                                  <li key={i} style={styles.stepItem}>{s.text}</li>
                                ))}
                              </ol>
                            ))
                        : phase.steps && (
                            <ol style={styles.stepsList}>
                              {phase.steps.map((s, i) => (
                                <li key={i} style={styles.stepItem}>{s.text}</li>
                              ))}
                            </ol>
                          )}

                      {phase.table && (
                        <table style={styles.table}>
                          <thead>
                            <tr>
                              {phase.table.headers.map((h) => (
                                <th key={h} style={styles.th}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {phase.table.rows.map((row, i) => (
                              <tr key={i}>
                                {row.map((cell, j) => (
                                  <td key={j} style={styles.td}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}

                      {phase.subGuide && (
                        <div style={styles.subGuide}>
                          <div style={styles.subGuideTitle}>{phase.subGuide.title}</div>
                          {phase.subGuide.note && <div style={styles.subGuideNote}>{phase.subGuide.note}</div>}
                          {phase.subGuide.phases.map((sub) => (
                            <div key={sub.title} style={styles.subPhase}>
                              <div style={styles.subPhaseTitle}>{sub.title}</div>
                              <ol style={styles.stepsList}>
                                {sub.steps.map((s, i) => (
                                  <li key={i} style={styles.stepItem}>{s.text}</li>
                                ))}
                              </ol>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      {/* Phase 16 — IT team, not a checkable task */}
      <section style={styles.group}>
        <div style={styles.groupHeading}>
          <UserCog size={17} color="#275C54" />
          <h2 style={styles.groupTitle}>Meet the XBL IT Team</h2>
        </div>
        <div style={styles.contactGrid}>
          {IT_TEAM.map((c) => (
            <div key={c.name} style={styles.contactCard}>
              <div style={styles.contactName}>{c.name}</div>
              <div style={styles.contactRole}>{c.role}</div>
              <div style={styles.contactDetail}>{c.email}</div>
              <div style={styles.contactDetail}>{c.phone}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing items: in-person session + feedback */}
      <section style={styles.group}>
        <div style={styles.groupHeading}>
          <Fingerprint size={17} color="#275C54" />
          <h2 style={styles.groupTitle}>Wrap Up</h2>
        </div>
        <div style={styles.phaseList}>
          <ClosingItem
            id="fingerprint"
            icon={Fingerprint}
            title="Fingerprint enrollment (in-person)"
            summary="Door access (Jirason) and canteen access (Mocca) — two separate enrollments, done on-site with Xbigly IT."
            done={done.has("fingerprint")}
            onToggle={() => toggleDone("fingerprint")}
          />
          <ClosingItem
            id="feedback"
            icon={ClipboardCheck}
            title="Onboarding feedback"
            summary="Once you've completed onboarding, fill in the IT Onboarding Feedback Survey so the team can keep improving the process."
            done={done.has("feedback")}
            onToggle={() => toggleDone("feedback")}
          />
        </div>
      </section>
    </main>
  );
}

function ClosingItem({
  id,
  icon: Icon,
  title,
  summary,
  done,
  onToggle,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  summary: string;
  done: boolean;
  onToggle: () => void;
}) {
  return (
    <div style={styles.phaseCard} key={id}>
      <button style={styles.phaseHeader} onClick={onToggle}>
        <span style={styles.checkBtn}>
          {done ? <CheckCircle2 size={20} color="#163C36" /> : <Circle size={20} color="#C9D6D1" />}
        </span>
        <Icon size={17} color="#163C36" />
        <span style={styles.phaseTitleWrap}>
          <span style={{ ...styles.phaseTitle, textDecoration: done ? "line-through" : "none", color: done ? "#8A9199" : "#11241F" }}>
            {title}
          </span>
          <span style={styles.phaseSummary}>{summary}</span>
        </span>
      </button>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: { maxWidth: 860, margin: "0 auto", padding: "56px 32px 80px", color: "#11241F" },
  headerRow: { marginBottom: 20 },
  title: { fontSize: 30, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.02em" },
  desc: { color: "#55606C", fontSize: 14.5, lineHeight: 1.6, margin: 0, maxWidth: 620 },
  progressCard: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: "14px 18px",
    marginBottom: 32,
  },
  progressTopRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 },
  progressLabel: { fontSize: 13, fontWeight: 600, color: "#163C36" },
  progressActions: { display: "flex", alignItems: "center", gap: 6 },
  progressDivider: { color: "#C9D6D1", fontSize: 12 },
  textButton: { background: "none", border: "none", color: "#275C54", fontSize: 12.5, fontWeight: 600, cursor: "pointer", padding: 0, fontFamily: "inherit" },
  progressTrack: { height: 6, borderRadius: 999, background: "#E6EFEC", overflow: "hidden" },
  progressFill: { height: "100%", background: "#163C36", borderRadius: 999, transition: "width 0.2s ease" },
  group: { marginBottom: 30 },
  groupHeading: { display: "flex", alignItems: "center", gap: 8, marginBottom: 12 },
  groupTitle: { fontSize: 17, fontWeight: 700 },
  phaseList: { display: "flex", flexDirection: "column", gap: 10 },
  phaseCard: { background: "#fff", border: "1px solid #E1E5EA", borderRadius: 10, overflow: "hidden" },
  phaseHeader: {
    width: "100%",
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "13px 16px",
    background: "none",
    border: "none",
    cursor: "pointer",
    textAlign: "left",
    fontFamily: "inherit",
  },
  checkBtn: { background: "none", border: "none", padding: 0, cursor: "pointer", display: "flex", marginTop: 1, flexShrink: 0 },
  phaseTitleWrap: { display: "flex", flexDirection: "column", gap: 3, flex: 1, minWidth: 0 },
  phaseTitle: { fontSize: 14, fontWeight: 600 },
  phaseSummary: { fontSize: 12.5, color: "#55606C", lineHeight: 1.45 },
  phaseBody: { padding: "0 16px 18px 46px", display: "flex", flexDirection: "column", gap: 12 },
  noteBox: { background: "#FBF0DE", border: "1px solid #EFD9AE", color: "#7A5A22", fontSize: 12.5, borderRadius: 8, padding: "9px 12px", lineHeight: 1.5 },
  linksRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  linkPill: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    fontSize: 12.5,
    fontWeight: 600,
    color: "#163C36",
    background: "#E6EFEC",
    borderRadius: 999,
    padding: "6px 12px",
    textDecoration: "none",
  },
  osTabs: { display: "flex", gap: 6 },
  osTab: {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12.5,
    fontWeight: 600,
    color: "#55606C",
    background: "#F6F7F9",
    border: "1px solid #E1E5EA",
    borderRadius: 999,
    padding: "6px 13px",
    cursor: "pointer",
  },
  osTabActive: { background: "#163C36", color: "#fff", borderColor: "#163C36" },
  stepsList: { margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 7 },
  stepItem: { fontSize: 13.5, lineHeight: 1.55, color: "#11241F" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 12.5 },
  th: { textAlign: "left", padding: "7px 10px", background: "#F6F7F9", color: "#55606C", fontWeight: 600, borderBottom: "1px solid #E1E5EA" },
  td: { padding: "7px 10px", borderBottom: "1px solid #F0F2F1", color: "#11241F" },
  subGuide: { background: "#F6F7F9", border: "1px solid #E1E5EA", borderRadius: 8, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 },
  subGuideTitle: { fontSize: 13, fontWeight: 700, color: "#163C36" },
  subGuideNote: { fontSize: 12, color: "#55606C", marginTop: -6 },
  subPhase: { display: "flex", flexDirection: "column", gap: 6 },
  subPhaseTitle: { fontSize: 12.5, fontWeight: 600, color: "#275C54" },
  contactGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 },
  contactCard: { background: "#fff", border: "1px solid #E1E5EA", borderRadius: 10, padding: "14px 16px" },
  contactName: { fontSize: 14, fontWeight: 700, marginBottom: 2 },
  contactRole: { fontSize: 12.5, color: "#275C54", marginBottom: 8 },
  contactDetail: { fontSize: 12.5, color: "#55606C", lineHeight: 1.6 },
};
