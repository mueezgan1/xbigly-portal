"use client";

type Bug = {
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
  //logo: string;
};

// Your Jira Cloud domain — same for every app, only the project/issue type differ.
const JIRA_DOMAIN = "https://dischem-it.atlassian.net";

const BUGS: Bug[] = [
  {
    id: "cart",
    name: "Cart",
    description: "",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    //logo: "/logos/claude.png",
  },
  {
    id: "payment",
    name: "Payment",
    description: "",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    //logo: "/logos/confluence.png",
  },
  {
    id: "login",
    name: "Login",
    description: "",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    //logo: "/logos/jira.png",
  },
  {
    id: "sign-up",
    name: "Sign Up",
    description: "",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    //logo: "/logos/sap-cc.png",
  },
  /*{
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
  },*/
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

function buildJiraUrl(bug: Bug): string {
  const params = new URLSearchParams({
    pid: bug.jiraProjectId as string,
    issuetype: bug.jiraIssueTypeId as string,
    summary: `Access request: ${bug.name}`,
    description: bug.description,
    priority: PRIORITY_MEDIUM,
  });

  // "Start date" (customfield_10015) has shown up under the same ID on
  // both projects we've checked so far — safe to always send it.
  params.set("customfield_10015", todayAsJiraDate());

  // "Category" is specific to the XBL IT Requests project.
  if (bug.jiraProjectId === "11609") {
    params.set("customfield_11501", CATEGORY_SOFTWARE);
  }

  if (bug.jiraAssigneeId) {
    params.set("assignee", bug.jiraAssigneeId);
  }

  if (bug.jiraLabels && bug.jiraLabels.length > 0) {
    for (const label of bug.jiraLabels) {
      params.append("labels", label);
    }
  }

  // "Effort" is specific to the Shopper project (customfield_11768).
  if (bug.jiraProjectId === "11279" && bug.jiraEffortId) {
    params.set("customfield_11768", bug.jiraEffortId);
  }

  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

function handleRequestAccess(bug: Bug) {
  if (!bug.jiraProjectId || !bug.jiraIssueTypeId) {
    alert(
      `The Jira link for "${bug.name}" isn't set up yet — project/issue type IDs are still missing.`
    );
    return;
  }

  window.open(buildJiraUrl(bug), "_blank");
}

export default function BugloggingGrid() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Bug Logging</h1>
      <p style={styles.desc}>
        Click a bug below to start a Jira ticket for it. Most fields will be
        pre-filled — you'll just need to add a description.
      </p>

      <div style={styles.grid}>
        {BUGS.map((bug) => (
          <div key={bug.id} style={styles.card}>
            <div style={styles.logoWrap}>
              <img
                //src={bug.logo}
                alt={`${bug.name} logo`}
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
              <div style={styles.logoFallback}>{bug.name.charAt(0)}</div>
            </div>
            <h3 style={styles.cardTitle}>{bug.name}</h3>
            <p style={styles.cardDesc}>{bug.description}</p>
            <button
              style={
                bug.jiraProjectId && bug.jiraIssueTypeId
                  ? styles.button
                  : styles.buttonPending
              }
              onClick={() => handleRequestAccess(bug)}
            >
              {bug.jiraProjectId && bug.jiraIssueTypeId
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
