"use client";

type App = {
  id: string;
  name: string;
  description: string;
  // Jira project ID and issue type ID (numbers, as strings) — leave null
  // until we've confirmed the prefill link works for that project.
  jiraProjectId: string | null;
  jiraIssueTypeId: string | null;
  // Path to a logo file in /public/logos — falls back to an initial if missing
  logo: string;
};

// Your Jira Cloud domain — same for every app, only the project/issue type differ.
const JIRA_DOMAIN = "https://dischem-it.atlassian.net";

const APPS: App[] = [
  {
    id: "claude",
    name: "Claude",
    description: "Request access, or log an issue with Claude.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/claude.png",
  },
  {
    id: "confluence",
    name: "Confluence",
    description: "Request access, or log an issue with Confluence.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/confluence.png",
  },
  {
    id: "jira",
    name: "Jira",
    description: "Request access, or log an issue with Jira.",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/jira.png",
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
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/github.png",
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
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/miro.png",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "Request access, or log an issue with ChatGPT.",
    jiraProjectId: null,
    jiraIssueTypeId: null,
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

function buildJiraUrl(app: App): string {
  const params = new URLSearchParams({
    pid: app.jiraProjectId as string,
    issuetype: app.jiraIssueTypeId as string,
    summary: `Access request: ${app.name}`,
  });
  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

function handleRequestAccess(app: App) {
  if (!app.jiraProjectId || !app.jiraIssueTypeId) {
    alert(
      `The Jira link for "${app.name}" isn't set up yet — project/issue type IDs are still missing.`
    );
    return;
  }

  window.open(buildJiraUrl(app), "_blank");
}

export default function AppAccessGrid() {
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
              onClick={() => handleRequestAccess(app)}
            >
              {app.jiraProjectId && app.jiraIssueTypeId
                ? "Request Access"
                : "Request Access (not linked yet)"}
            </button>
          </div>
        ))}
      </div>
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
};
