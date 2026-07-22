"use client";

import { useState } from "react";

type SubOption = {
  label: string;
  // Extra detail appended to the ticket description when this is picked
  detail: string;
};

type App = {
  id: string;
  name: string;
  description: string;
  // Jira project ID and issue type ID (numbers, as strings) — leave null
  // until we've confirmed the prefill link works for that project.
  jiraProjectId: string | null;
  jiraIssueTypeId: string | null;
  // Optional — Jira accountId of who this ticket should be assigned to.
  // Leave undefined if it should go in unassigned.
  jiraAssigneeId?: string;
  // Optional — plain text labels to attach (e.g. ["github"])
  jiraLabels?: string[];
  // Optional — value for the "Effort" custom field on projects that have it
  jiraEffortId?: string;
  // Path to a logo file in /public/logos — falls back to an initial if missing
  logo: string;
  // Optional — if set, clicking "Request Access" opens a picker of these
  // specific things (e.g. Jira boards, GitHub repos) instead of going
  // straight to Jira. Any app can have this, not just Jira/GitHub.
  subOptions?: SubOption[];
};

// Your Jira Cloud domain — same for every app, only the project/issue type differ.
const JIRA_DOMAIN = "https://dischem-it.atlassian.net";

const APPS: App[] = [
  {
    id: "claude",
    name: "Claude",
    description: "Request access, or log an issue with Claude.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/claude.png",
  },
  {
    id: "confluence",
    name: "Confluence",
    description: "Request access, or log an issue with Confluence.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/confluence.png",
    subOptions: [
      { label: "Confluence", detail: "get access to Confluence" },      
      { label: "Auto Claming", detail: "get access to Auto Claming" },
      { label: "Braze", detail: "get access to Braze" },
      { label: "BRIX ARCHIVE", detail: "get access to BRIX ARCHIVE" },
      { label: "BW4 Project - Greenfield Implementation", detail: "get access to BW4 Project - Greenfield Implementation" },
      { label: "BW4 System", detail: "get access to BW4 System" },
      { label: "CC Version .2", detail: "get access to CC Version .2" },
      { label: "Change Control Docs", detail: "get access to Change Control Docs" },      
      { label: "Customer Insights", detail: "get access to Customer Insights`" },
      { label: "DCL Confluence Space Home", detail: "get access to DCL Confluence Space Home" },
      { label: "DCL Phase2 Home", detail: "get access to DCL Phase2 Home" },
      { label: "Dis-Chem - Feature Squad", detail: "get access to Dis-Chem - Feature Squad" },
      { label: "Dis-Chem & Picup Delivery Branded Driver Solution", detail: "get access to Dis-Chem & Picup Delivery Branded Driver Solution" },
      { label: "Dis-Chem S/4 Conversion & Related Projects Home", detail: "get access to Dis-Chem S/4 Conversion & Related Projects Home" },
      { label: "eCommerce Projects", detail: "get access to eCommerce Projects" },
      { label: "GK File updates/Config Home", detail: "get access to GK File updates/Config Home" },
      { label: "GK POS Team", detail: "get access to GK POS Team" },
      { label: "GK Repository", detail: "get access to GK Repository" },
      { label: "Integration Services", detail: "get access to Integration Services" },
      { label: "Knowledge base", detail: "get access to Knowledge base" },
      { label: "Loyalty 2.0 Home", detail: "get access to Loyalty 2.0 Home" },      
      { label: "Management team", detail: "get access to Management team`" },
      { label: "Online CC UAT Home", detail: "get access to Online CC UAT Home" },
      { label: "promo-optimization", detail: "get access to promo-optimization" },
      { label: "Risk and issue management", detail: "get access to Risk and issue management" },
      { label: "RPA", detail: "get access to RPA" },
      { label: "S/4 HyperCare Issue Register", detail: "get access to S/4 HyperCare Issue Register" },
      { label: "S/4 Project documents", detail: "get access to S/4 Project documents" },
      { label: "S/4Hana", detail: "get access to S/4Hana" },
      { label: "SAC Dashboard", detail: "get access to SAC Dashboard" },
      { label: "SAP BW/4HANA Training", detail: "get access to SAP BW/4HANA Training" },
      { label: "SAP Commerce Cloud Team", detail: "get access to SAP Commerce Cloud Team" },
      { label: "SAP CRM", detail: "get access to SAP CRM" },      
      { label: "SAP EWM", detail: "get access to SAP EWM" },
      { label: "SAP_Development", detail: "get access to SAP_Development" },
      { label: "SAP_FI", detail: "get access to SAP_FI" },
      { label: "SAPCC", detail: "get access to SAPCC" },
      { label: "SEO Implementation", detail: "get access to SEO Implementation" },
      { label: "Software Development", detail: "get access to Software Development" },
      { label: "X Bigly Labs - BiglyVerse", detail: "get access to X Bigly Labs - BiglyVerse" },
      { label: "X Bigly Labs - Tribe 1 - Digital Channels", detail: "get access to X Bigly Labs - Tribe 1 - Digital Channels" },
      { label: "X Bigly Labs - Tribe 2 - Integrated Health Enablement", detail: "get access to X Bigly Labs - Tribe 2 - Integrated Health Enablement" },
      { label: "XBl", detail: "get access to XBl" },
    ],
  },
  {
    id: "jira",
    name: "Jira",
    description: "Please review my account and grant me access to Jira.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/jira.png",
    subOptions: [
  { label: "Jira", detail: "get access to Jira" },    
  { label: "Admin Dashboard", detail: "get access to Admin Dashboard" },
  { label: "Bugs F&F", detail: "get access to Bugs F&F" },
  { label: "CC Go_Live Dashboard Open Items", detail: "get access to CC Go_Live Dashboard Open Items" },
  { label: "Chaldon", detail: "get access to Chaldon" },
  { label: "Com Pay Fulfill Dashboard", detail: "get access to Com Pay Fulfill Dashboard" },
  { label: "CRM Workbook Xbl", detail: "get access to CRM Workbook Xbl" },
  { label: "Default dashboard", detail: "get access to Default dashboard" },
  { label: "Development Dash Board", detail: "get access to Development Dash Board" },
  { label: "Finance Weekly Update", detail: "get access to Finance Weekly Update" },
  { label: "HCM Dashboard Update", detail: "get access to HCM Dashboard Update" },
  { label: "Health - MLP Delivery", detail: "get access to Health - MLP Delivery" },
  { label: "JIRA Test Cases - Status of Uploads", detail: "get access to JIRA Test Cases - Status of Uploads" },
  { label: "Loyalty 2.0 Dashboard", detail: "get access to Loyalty 2.0 Dashboard" },
  { label: "Overview", detail: "get access to Overview" },
  { label: "QA Bug Management - Health", detail: "get access to QA Bug Management - Health" },
  { label: "QA Health Bugs tracking dashboard", detail: "get access to QA Health Bugs tracking dashboard" },
  { label: "Retail", detail: "get access to Retail" },
  { label: "Retail Weekly Update", detail: "get access to Retail Weekly Update" },
  { label: "RQ1 Testing Progress Dashboard", detail: "get access to RQ1 Testing Progress Dashboard" },
  { label: "S/4 HANA Production Cut Over Progress", detail: "get access to S/4 HANA Production Cut Over Progress" },
  { label: "S/4 Transformation Development Issues", detail: "get access to S/4 Transformation Development Issues" },
  { label: "S/4 UAT Testing Progress", detail: "get access to S/4 UAT Testing Progress" },
  { label: "SAP_Development", detail: "get access to SAP_Development" },
  { label: "SOTF2 - Programme overview", detail: "get access to SOTF2 - Programme overview" },
  { label: "Spartacus Bug", detail: "get access to Spartacus Bug" },
  { label: "Squads Health", detail: "get access to Squads Health" },
  { label: "Testing Statistics", detail: "get access to Testing Statistics" },
  { label: "XIS Web Dashboard", detail: "get access to XIS Web Dashboard" },
]
  
  },
  {
    id: "sap-cc",
    name: "SAP CC",
    description: "Request access, or log an issue with SAP CC.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/sap-cc.png",
  },
  {
    id: "sap",
    name: "SAP",
    description: "Request access, or log an issue with SAP.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/sap.png",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Request access, or log an issue with GitHub.",
    jiraProjectId: "11279",
    jiraIssueTypeId: "10005",
    jiraAssigneeId: "712020:2a1881e5-67fb-4461-8b2e-03aa4d0c5d9d", // Yusuf Kaka
    jiraLabels: ["github"],
    jiraEffortId: "11803", // "Small"
    logo: "/logos/github.png",
    subOptions: [
      { label: "Repo One", detail: "get access to the Repo One repository" },
      { label: "Repo Two", detail: "get access to the Repo Two repository" },
      { label: "Repo Three", detail: "get access to the Repo Three repository" },
    ],
  },
  {
    id: "testflight",
    name: "TestFlight",
    description: "Request access, or log an issue with TestFlight.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/testflight.png",
  },
  {
    id: "fitbit-tool",
    name: "Fitbit Tool",
    description: "Request access, or log an issue with the Fitbit tool.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/fitbit-tool.png",
  },
  {
    id: "miro",
    name: "Miro",
    description: "Request access, or log an issue with Miro.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/miro.png",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "Request access, or log an issue with ChatGPT.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/chatgpt.png",
  },
  {
    id: "concur",
    name: "Concur",
    description: "Request access, or log an issue with Concur.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/concur.png",
  },
  {
    id: "heat",
    name: "HEAT",
    description: "Request access, or log an issue with HEAT.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/heat.png",
  },
  {
    id: "success-factors",
    name: "Success Factors",
    description: "Request access, or log an issue with Success Factors.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/success-factors.png",
  },
];

const PRIORITY_MEDIUM = "3"; // from /rest/api/3/priority — "Medium"
const CATEGORY_SOFTWARE = "11470"; // customfield_11501 option — "Software"

function todayAsJiraDate(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function buildJiraUrl(app: App, subOption?: SubOption): string {
  const description = subOption
    ? `${app.description} Specifically, I'd like to ${subOption.detail}.`
    : app.description;

  const params = new URLSearchParams({
    pid: app.jiraProjectId as string,
    issuetype: app.jiraIssueTypeId as string,
    summary: subOption
      ? `Access request: ${app.name} — ${subOption.label}`
      : `Access request: ${app.name}`,
    description,
    priority: PRIORITY_MEDIUM,
  });

  // "Start date" (customfield_10015) has shown up under the same ID on
  // both projects we've checked so far — safe to always send it.
  params.set("customfield_10015", todayAsJiraDate());

  // "Category" is specific to the XBL IT Requests project.
  if (app.jiraProjectId === "11609") {
    params.set("customfield_11501", CATEGORY_SOFTWARE);
  }

  if (app.jiraAssigneeId) {
    params.set("assignee", app.jiraAssigneeId);
  }

  if (app.jiraLabels && app.jiraLabels.length > 0) {
    for (const label of app.jiraLabels) {
      params.append("labels", label);
    }
  }

  // "Effort" is specific to the Shopper project (customfield_11768).
  if (app.jiraProjectId === "11279" && app.jiraEffortId) {
    params.set("customfield_11768", app.jiraEffortId);
  }

  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

function openJiraFor(app: App, subOption?: SubOption) {
  if (!app.jiraProjectId || !app.jiraIssueTypeId) {
    alert(
      `The Jira link for "${app.name}" isn't set up yet — project/issue type IDs are still missing.`
    );
    return;
  }
  window.open(buildJiraUrl(app, subOption), "_blank");
}

export default function AppAccessGrid() {
  const [openApp, setOpenApp] = useState<App | null>(null);
  const [search, setSearch] = useState("");

  function handleCardClick(app: App) {
    if (app.subOptions && app.subOptions.length > 0) {
      setOpenApp(app);
      setSearch("");
    } else {
      openJiraFor(app);
    }
  }

  function handlePick(subOption: SubOption) {
    if (openApp) {
      openJiraFor(openApp, subOption);
    }
    setOpenApp(null);
  }

  const filteredOptions =
    openApp?.subOptions?.filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    ) ?? [];

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>App Access</h1>
      <p style={styles.desc}>
        Click an app below to start a Jira ticket for it. Most fields will be
        pre-filled — you'll just need to add a description.
      </p>

      <div style={styles.grid}>
        {APPS.map((app) => (
          <div key={app.id} style={styles.card}>
            <div style={styles.logoWrap}>
              <img
                src={app.logo}
                alt={`${app.name} logo`}
                style={styles.logoImg}
                onError={(e) => {
                  // Logo file not found yet — hide the broken image and
                  // show the fallback initial badge instead.
                  const img = e.currentTarget;
                  img.style.display = "none";
                  const fallback = img.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div style={styles.logoFallback}>{app.name.charAt(0)}</div>
            </div>
            <h3 style={styles.cardTitle}>{app.name}</h3>
            <p style={styles.cardDesc}>{app.description}</p>
            <button
              style={
                app.jiraProjectId && app.jiraIssueTypeId
                  ? styles.button
                  : styles.buttonPending
              }
              onClick={() => handleCardClick(app)}
            >
              {app.jiraProjectId && app.jiraIssueTypeId
                ? "Request Access"
                : "Request Access (not linked yet)"}
            </button>
          </div>
        ))}
      </div>

      {openApp && (
        <div style={styles.overlay} onClick={() => setOpenApp(null)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 style={styles.modalTitle}>
              What do you need for {openApp.name}?
            </h3>
            <p style={styles.modalDesc}>
              Pick the specific thing you're requesting — this fills in more
              detail on the ticket than a generic request would.
            </p>
            <input
              type="text"
              autoFocus
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={styles.modalSearch}
            />
            <div style={styles.modalOptions}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => (
                  <button
                    key={opt.label}
                    style={styles.modalOptionButton}
                    onClick={() => handlePick(opt)}
                  >
                    {opt.label}
                  </button>
                ))
              ) : (
                <p style={styles.modalNoResults}>No matches.</p>
              )}
            </div>
            <button
              style={styles.modalCancel}
              onClick={() => setOpenApp(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 1040,
    margin: "0 auto",
    padding: "56px 32px 80px",
  },
  title: {
    fontSize: 28,
    marginBottom: 10,
  },
  desc: {
    color: "#55606C",
    fontSize: 14.5,
    marginBottom: 32,
    maxWidth: 560,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: 16,
  },
  card: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: 20,
    display: "flex",
    flexDirection: "column",
  },
  logoWrap: {
    width: 44,
    height: 44,
    marginBottom: 14,
    position: "relative",
  },
  logoImg: {
    width: 44,
    height: 44,
    objectFit: "contain",
    borderRadius: 8,
  },
  logoFallback: {
    width: 44,
    height: 44,
    borderRadius: 8,
    background: "#163C36",
    color: "#fff",
    fontSize: 17,
    fontWeight: 700,
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 0,
    left: 0,
  },
  cardTitle: {
    fontSize: 15.5,
    marginBottom: 8,
    color: "#163C36",
  },
  cardDesc: {
    color: "#55606C",
    fontSize: 13.5,
    marginBottom: 16,
    flexGrow: 1,
  },
  button: {
    background: "#163C36",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13.5,
    fontWeight: 500,
    cursor: "pointer",
  },
  buttonPending: {
    background: "#fff",
    color: "#163C36",
    border: "1px solid #163C36",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13.5,
    fontWeight: 500,
    cursor: "pointer",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(18, 36, 31, 0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 50,
    padding: 20,
  },
  modal: {
    background: "#fff",
    borderRadius: 14,
    padding: 28,
    maxWidth: 400,
    width: "100%",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 700,
    marginBottom: 8,
    color: "#12241F",
  },
  modalDesc: {
    color: "#55606C",
    fontSize: 13.5,
    marginBottom: 20,
    lineHeight: 1.4,
  },
  modalSearch: {
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #E1E5EA",
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 13.5,
    marginBottom: 12,
    outline: "none",
  },
  modalOptions: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 16,
    maxHeight: 260,
    overflowY: "auto",
    paddingRight: 4,
  },
  modalOptionButton: {
    background: "#F4F7F5",
    color: "#163C36",
    border: "1px solid #E1E5EA",
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 13.5,
    fontWeight: 500,
    cursor: "pointer",
    textAlign: "left",
    flexShrink: 0,
  },
  modalNoResults: {
    color: "#8A9199",
    fontSize: 13,
    padding: "8px 2px",
  },
  modalCancel: {
    background: "none",
    border: "none",
    color: "#55606C",
    fontSize: 13,
    cursor: "pointer",
    padding: 0,
  },
};
