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
  jiraAssigneeId?: string;
  // Optional — plain text labels to attach
  jiraLabels?: string[];
  // Optional — value for the "Effort" custom field on projects that have it
  jiraEffortId?: string;
  // Path to an icon in /public/bug-icons
  icon: string;
};

// Your Jira Cloud domain — same for every category, only the project/issue type differ.
const JIRA_DOMAIN = "https://dischem-it.atlassian.net";

const BUGS: Bug[] = [
  {
    id: "cart",
    name: "Cart",
    description: "",
    jiraProjectId: "13332",
    jiraIssueTypeId: "12184",
    icon: "/bug-icons/cart.png",
  },
  {
    id: "payment",
    name: "Payment",
    description: "",
    jiraProjectId: "13332",
    jiraIssueTypeId: "12184",
    icon: "/bug-icons/payment.png",
  },
  {
    id: "login",
    name: "Login",
    description: "",
    jiraProjectId: "13332",
    jiraIssueTypeId: "12184",
    icon: "/bug-icons/login.png",
  },
  {
    id: "sign-up",
    name: "Sign Up",
    description: "",
    jiraProjectId: "13332",
    jiraIssueTypeId: "12184",
    icon: "/bug-icons/signup.png",
  },
  {
    id: "script-upload",
    name: "Script Upload",
    description: "",
    jiraProjectId: "11738",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/script-upload.png",
  },
  {
    id: "address-core",
    name: "Address / Delivery (Core)",
    description: "",
    jiraProjectId: "11278",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/address-core.png",
  },
  {
    id: "address-pay-fulfill",
    name: "Address / Delivery (Pay & Fulfill)",
    description: "",
    jiraProjectId: "11705",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/address-payfulfill.png",
  },
  {
    id: "address-health",
    name: "Address / Delivery (Health)",
    description: "",
    jiraProjectId: "11738",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/address-health.png",
  },
  {
    id: "clinic-booking-app",
    name: "Clinic Booking (App)",
    description: "",
    jiraProjectId: "11738",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/clinic-app.png",
  },
  {
    id: "clinic-booking-in-store",
    name: "Clinic Booking (In-Store)",
    description: "",
    jiraProjectId: "14398",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/clinic-instore.png",
  },
  {
    id: "store-locator",
    name: "Store Locator / Map",
    description: "",
    jiraProjectId: "11278",
    jiraIssueTypeId: "10007",
    icon: "/bug-icons/store-locator.png",
  },
  {
    id: "better-rewards",
    name: "Better Rewards",
    description: "",
    jiraProjectId: "10054",
    jiraIssueTypeId: "11308",
    icon: "/bug-icons/better-rewards.png",
  },
];

const PRIORITY_MEDIUM = "3"; // from /rest/api/3/priority — "Medium"
const CATEGORY_SOFTWARE = "11470"; // customfield_11501 option — "Software"
const FLAGGED_IMPEDIMENT = "10019"; // customfield_10021 option — "Impediment"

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
    summary: `Bug report: ${bug.name}`,
    description: bug.description,
    priority: PRIORITY_MEDIUM,
  });

  // "Start date" (customfield_10015) has shown up under the same ID on
  // both projects we've checked so far — safe to always send it.
  params.set("customfield_10015", todayAsJiraDate());

  // "Flagged" (customfield_10021) — same field ID across every project we
  // checked, so it's safe to set unconditionally. All bug reports from the
  // Help Desk are treated as blocking by default.
  params.set("customfield_10021", FLAGGED_IMPEDIMENT);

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

function handleLogBug(bug: Bug) {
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
        Click a category below to start a Jira bug ticket for it. Most
        fields will be pre-filled — you'll just need to add a description.
      </p>

      <div style={styles.grid}>
        {BUGS.map((bug) => (
          <div key={bug.id} className="bug-card" style={styles.card}>
            <div style={styles.iconBackdrop}>
              <img
                src={bug.icon}
                alt={`${bug.name} icon`}
                style={styles.icon}
                onError={(e) => {
                  const img = e.currentTarget;
                  img.style.display = "none";
                  const fallback = img.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div style={{ ...styles.logoFallback, display: "none" }}>
                {bug.name.charAt(0)}
              </div>
            </div>
            <h3 style={styles.cardTitle}>{bug.name}</h3>
            {bug.description ? (
              <p style={styles.cardDesc}>{bug.description}</p>
            ) : (
              <div style={styles.cardDescSpacer} />
            )}
            <button
              className="bug-button"
              style={
                bug.jiraProjectId && bug.jiraIssueTypeId
                  ? styles.button
                  : styles.buttonPending
              }
              onClick={() => handleLogBug(bug)}
            >
              {bug.jiraProjectId && bug.jiraIssueTypeId
                ? "Log Bug"
                : "Log Bug (not linked yet)"}
            </button>
          </div>
        ))}
      </div>

      <style>{`
        .bug-card {
          transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
        }
        .bug-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(22, 60, 54, 0.10);
          border-color: #C9D6D1;
        }
        .bug-button {
          transition: background 0.15s ease, opacity 0.15s ease;
        }
        .bug-button:hover {
          opacity: 0.88;
        }
      `}</style>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "56px 32px 80px",
  },
  title: {
    fontSize: 30,
    fontWeight: 700,
    marginBottom: 10,
    color: "#12241F",
    letterSpacing: "-0.01em",
  },
  desc: {
    color: "#55606C",
    fontSize: 14.5,
    marginBottom: 36,
    maxWidth: 560,
    lineHeight: 1.5,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: 18,
  },
  card: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 14,
    padding: "22px 20px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "0 1px 2px rgba(22, 60, 54, 0.04)",
  },
  iconBackdrop: {
    width: 88,
    height: 88,
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 30%, #EEF5F1 0%, #E3EDE7 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    position: "relative",
  },
  icon: {
    width: 56,
    height: 56,
    objectFit: "contain",
  },
  logoFallback: {
    width: 44,
    height: 44,
    borderRadius: 8,
    background: "#163C36",
    color: "#fff",
    fontSize: 17,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: 600,
    marginBottom: 6,
    color: "#163C36",
  },
  cardDesc: {
    color: "#55606C",
    fontSize: 13.5,
    marginBottom: 16,
    flexGrow: 1,
    lineHeight: 1.4,
  },
  cardDescSpacer: {
    flexGrow: 1,
    marginBottom: 6,
  },
  button: {
    background: "#163C36",
    color: "#fff",
    border: "none",
    borderRadius: 999,
    padding: "10px 16px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
  },
  buttonPending: {
    background: "#fff",
    color: "#163C36",
    border: "1px solid #163C36",
    borderRadius: 999,
    padding: "10px 16px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
  },
};
