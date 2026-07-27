"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

type SubOption = {
  label: string;
  detail?: string;
};

type App = {
  id: string;
  name: string;
  description: string;
  category: string;
  jiraProjectId: string | null;
  jiraIssueTypeId: string | null;
  jiraAssigneeId?: string;
  jiraLabels?: string[];
  jiraEffortId?: string;
  logo: string;
  subOptions?: SubOption[];
};

const JIRA_DOMAIN = "https://dischem-it.atlassian.net";
const PRIORITY_MEDIUM = "3";
const CATEGORY_SOFTWARE = "11470";

const options = (labels: string[]): SubOption[] =>
  labels.map((label) => ({ label }));

const APPS: App[] = [
  {
    id: "claude",
    name: "Claude",
    description: "AI assistant for writing, research, and technical work.",
    category: "AI tools",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/claude.png",
  },
  {
    id: "confluence",
    name: "Confluence",
    description: "Team documentation, knowledge bases, and project spaces.",
    category: "Collaboration",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/confluence.png",
    subOptions: options([
      "Confluence",
      "Auto Claiming",
      "Braze",
      "BRIX ARCHIVE",
      "BW4 Project - Greenfield Implementation",
      "BW4 System",
      "CC Version .2",
      "Change Control Docs",
      "Customer Insights",
      "DCL Confluence Space Home",
      "DCL Phase2 Home",
      "Dis-Chem - Feature Squad",
      "Dis-Chem & Picup Delivery Branded Driver Solution",
      "Dis-Chem S/4 Conversion & Related Projects Home",
      "eCommerce Projects",
      "GK File Updates/Config Home",
      "GK POS Team",
      "GK Repository",
      "Integration Services",
      "Knowledge Base",
      "Loyalty 2.0 Home",
      "Management Team",
      "Online CC UAT Home",
      "Promo Optimization",
      "Risk and Issue Management",
      "RPA",
      "S/4 HyperCare Issue Register",
      "S/4 Project Documents",
      "S/4HANA",
      "SAC Dashboard",
      "SAP BW/4HANA Training",
      "SAP Commerce Cloud Team",
      "SAP CRM",
      "SAP EWM",
      "SAP Development",
      "SAP FI",
      "SAPCC",
      "SEO Implementation",
      "Software Development",
      "X Bigly Labs - BiglyVerse",
      "X Bigly Labs - Tribe 1 - Digital Channels",
      "X Bigly Labs - Tribe 2 - Integrated Health Enablement",
      "XBL",
    ]),
  },
  {
    id: "jira",
    name: "Jira",
    description: "Project tracking, dashboards, and software delivery.",
    category: "Development",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/jira.png",
    subOptions: options([
      "Jira",
      "Admin Dashboard",
      "Bugs F&F",
      "CC Go-Live Dashboard Open Items",
      "Chaldon",
      "Com Pay Fulfill Dashboard",
      "CRM Workbook XBL",
      "Default Dashboard",
      "Development Dashboard",
      "Finance Weekly Update",
      "HCM Dashboard Update",
      "Health - MLP Delivery",
      "Jira Test Cases - Status of Uploads",
      "Loyalty 2.0 Dashboard",
      "Overview",
      "QA Bug Management - Health",
      "QA Health Bugs Tracking Dashboard",
      "Retail",
      "Retail Weekly Update",
      "RQ1 Testing Progress Dashboard",
      "S/4 HANA Production Cut Over Progress",
      "S/4 Transformation Development Issues",
      "S/4 UAT Testing Progress",
      "SAP Development",
      "SOTF2 - Programme Overview",
      "Spartacus Bug",
      "Squads Health",
      "Testing Statistics",
      "XIS Web Dashboard",
    ]),
  },
  {
    id: "sap-cc",
    name: "SAP CC",
    description: "SAP Commerce Cloud services and administration.",
    category: "Business systems",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/sap-cc.png",
  },
  {
    id: "sap",
    name: "SAP",
    description: "Enterprise operations, finance, and business processes.",
    category: "Business systems",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/sap.png",
  },
  {
    id: "github",
    name: "GitHub",
    description: "Source control, repositories, and development workflows.",
    category: "Development",
    jiraProjectId: "11279",
    jiraIssueTypeId: "10005",
    jiraAssigneeId: "712020:2a1881e5-67fb-4461-8b2e-03aa4d0c5d9d",
    jiraLabels: ["github"],
    jiraEffortId: "11803",
    logo: "/logos/github.png",
    subOptions: options(["Repo One", "Repo Two", "Repo Three"]),
  },
  {
    id: "testflight",
    name: "TestFlight",
    description: "Beta distribution and testing for Apple applications.",
    category: "Development",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/testflight.png",
  },
  {
    id: "fitbit-tool",
    name: "Fitbit Tool",
    description: "Fitbit support and connected health tooling.",
    category: "Business systems",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/fitbit-tool.png",
  },
  {
    id: "miro",
    name: "Miro",
    description: "Collaborative whiteboards, workshops, and visual planning.",
    category: "Collaboration",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/miro.png",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    description: "AI assistance for productivity, analysis, and development.",
    category: "AI tools",
    jiraProjectId: "11609",
    jiraIssueTypeId: "11188",
    logo: "/logos/chatgpt.png",
  },
  {
    id: "concur",
    name: "Concur",
    description: "Travel, expense, and invoice management.",
    category: "Business systems",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/concur.png",
  },
  {
    id: "heat",
    name: "HEAT",
    description: "IT service management and operational support.",
    category: "Support",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/heat.png",
  },
  {
    id: "success-factors",
    name: "Success Factors",
    description: "Employee, performance, and human-resources services.",
    category: "Business systems",
    jiraProjectId: null,
    jiraIssueTypeId: null,
    logo: "/logos/success-factors.png",
  },
];

function isAvailable(app: App): boolean {
  return Boolean(app.jiraProjectId && app.jiraIssueTypeId);
}

function todayAsJiraDate(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildJiraUrl(app: App, subOption?: SubOption): string {
  if (!app.jiraProjectId || !app.jiraIssueTypeId) {
    throw new Error(`Jira has not been configured for ${app.name}.`);
  }

  const detail =
    subOption?.detail ?? (subOption ? `get access to ${subOption.label}` : "");
  const description = subOption
    ? `Please review my account and grant me access to ${app.name}. Specifically, I'd like to ${detail}.`
    : `Please review my account and grant me access to ${app.name}.`;

  const params = new URLSearchParams({
    pid: app.jiraProjectId,
    issuetype: app.jiraIssueTypeId,
    summary: subOption
      ? `Access request: ${app.name} — ${subOption.label}`
      : `Access request: ${app.name}`,
    description,
    priority: PRIORITY_MEDIUM,
    customfield_10015: todayAsJiraDate(),
  });

  if (app.jiraProjectId === "11609") {
    params.set("customfield_11501", CATEGORY_SOFTWARE);
  }
  if (app.jiraAssigneeId) params.set("assignee", app.jiraAssigneeId);
  app.jiraLabels?.forEach((label) => params.append("labels", label));
  if (app.jiraProjectId === "11279" && app.jiraEffortId) {
    params.set("customfield_11768", app.jiraEffortId);
  }

  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

export default function AppAccessGrid() {
  const [openApp, setOpenApp] = useState<App | null>(null);
  const [appSearch, setAppSearch] = useState("");
  const [optionSearch, setOptionSearch] = useState("");
  const [preparing, setPreparing] = useState<SubOption | null>(null);
  const [message, setMessage] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const filteredApps = useMemo(() => {
    const query = appSearch.trim().toLowerCase();
    if (!query) return APPS;
    return APPS.filter((app) =>
      `${app.name} ${app.description} ${app.category}`
        .toLowerCase()
        .includes(query)
    );
  }, [appSearch]);

  const filteredOptions = useMemo(() => {
    const query = optionSearch.trim().toLowerCase();
    const allOptions = openApp?.subOptions ?? [];
    if (!query) return allOptions;
    return allOptions.filter((option) =>
      `${option.label} ${option.detail ?? ""}`.toLowerCase().includes(query)
    );
  }, [openApp, optionSearch]);

  function closeDialog() {
    setOpenApp(null);
    setOptionSearch("");
    setPreparing(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }

  function openRequest(app: App, subOption?: SubOption) {
    const jiraWindow = window.open(buildJiraUrl(app, subOption), "_blank");
    if (!jiraWindow) {
      setMessage("Your browser blocked the Jira window. Allow pop-ups and try again.");
      return;
    }
    jiraWindow.opener = null;
  }

  function handleAppClick(app: App, button: HTMLButtonElement) {
    if (!isAvailable(app)) return;
    setMessage("");
    if (app.subOptions?.length) {
      triggerRef.current = button;
      setOpenApp(app);
      setOptionSearch("");
      return;
    }
    openRequest(app);
  }

  function handlePick(option: SubOption) {
    if (!openApp || preparing) return;
    // Open synchronously from the click so browsers do not block the new tab.
    const jiraWindow = window.open("", "_blank");
    if (!jiraWindow) {
      setMessage("Your browser blocked the Jira window. Allow pop-ups and try again.");
      closeDialog();
      return;
    }
    jiraWindow.opener = null;
    setPreparing(option);
    const app = openApp;
    window.setTimeout(() => {
      jiraWindow.location.href = buildJiraUrl(app, option);
      closeDialog();
    }, 500);
  }

  useEffect(() => {
    if (!openApp) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => searchInputRef.current?.focus(), 0);

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape" && !preparing) closeDialog();
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [openApp, preparing]);

  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      dialogRef.current
        ?.querySelector<HTMLButtonElement>("[data-option]")
        ?.focus();
    }
  }

  return (
    <main className="access-page">
      <section className="hero" aria-labelledby="page-title">
        <span className="eyebrow">IT access portal</span>
        <h1 id="page-title">Application access</h1>
        <p>
          Choose an application and the Jira Code Assistant will prepare a
          pre-filled access request for you to review.
        </p>
      </section>

      <div className="toolbar">
        <label className="search">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Search applications</span>
          <input
            type="search"
            value={appSearch}
            onChange={(event) => setAppSearch(event.target.value)}
            placeholder="Search applications"
          />
          {appSearch && (
            <button
              type="button"
              onClick={() => setAppSearch("")}
              aria-label="Clear application search"
            >
              ×
            </button>
          )}
        </label>
        <span className="app-count" aria-live="polite">
          {filteredApps.length} {filteredApps.length === 1 ? "application" : "applications"}
        </span>
      </div>

      {message && (
        <div className="notice" role="alert">
          {message}
          <button type="button" onClick={() => setMessage("")} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}

      {filteredApps.length ? (
        <section className="grid" aria-label="Applications">
          {filteredApps.map((app) => {
            const available = isAvailable(app);
            return (
              <article className="card" key={app.id}>
                <div className="card-top">
                  <div className="logo-tile">
                    <img
                      src={app.logo}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  <span className={`badge ${available ? "ready" : "soon"}`}>
                    <span aria-hidden="true" />
                    {available ? "" : "Coming soon"}
                  </span>
                </div>

                <span className="category">{app.category}</span>
                <h2>{app.name}</h2>
                <p>{app.description}</p>
                <button
                  type="button"
                  className="start-button"
                  disabled={!available}
                  onClick={(event) => handleAppClick(app, event.currentTarget)}
                >
                  {available ? (
                    <>
                      Start request <span aria-hidden="true">→</span>
                    </>
                  ) : (
                    "Not available yet"
                  )}
                </button>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="empty">
          <strong>No applications found</strong>
          <span>Try a different name or category.</span>
          <button type="button" onClick={() => setAppSearch("")}>Clear search</button>
        </div>
      )}

      {openApp && (
        <div
          className="overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !preparing) closeDialog();
          }}
        >
          <div
            ref={dialogRef}
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-description"
          >
            {preparing ? (
              <div className="preparing" aria-live="polite">
                <div className="spinner" aria-hidden="true" />
                <h2>Preparing your Jira request</h2>
                <p>
                  Applying the correct project, request type, priority, and
                  application details.
                </p>
                <div className="selection">
                  <span>{openApp.name}</span>
                  <strong>{preparing.label}</strong>
                </div>
              </div>
            ) : (
              <>
                <header className="dialog-header">
                  <div className="dialog-brand">
                    <div className="mini-logo">
                      <span aria-hidden="true">{openApp.name.charAt(0)}</span>
                      <img
                        src={openApp.logo}
                        alt=""
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                    <span>{openApp.name}</span>
                  </div>
                  <button
                    type="button"
                    className="close"
                    onClick={closeDialog}
                    aria-label="Close dialog"
                  >
                    ×
                  </button>
                  <h2 id="dialog-title">Choose what you need in {openApp.name}</h2>
                  <p id="dialog-description">
                    Select an item and the Jira Code Assistant will prepare the
                    correct access request for you.
                  </p>
                  <label className="search option-search">
                    <span className="search-icon" aria-hidden="true">⌕</span>
                    <span className="sr-only">Search {openApp.name} options</span>
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={optionSearch}
                      onChange={(event) => setOptionSearch(event.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder={`Search ${openApp.name} options`}
                    />
                    {optionSearch && (
                      <button
                        type="button"
                        onClick={() => setOptionSearch("")}
                        aria-label="Clear option search"
                      >
                        ×
                      </button>
                    )}
                  </label>
                  <span className="result-count" aria-live="polite">
                    {filteredOptions.length} {filteredOptions.length === 1 ? "option" : "options"}
                  </span>
                </header>

                <div className="option-list">
                  {filteredOptions.length ? (
                    filteredOptions.map((option) => (
                      <button
                        data-option
                        type="button"
                        className="option"
                        key={option.label}
                        onClick={() => handlePick(option)}
                      >
                        <span className="option-mark" aria-hidden="true">
                          {option.label.charAt(0)}
                        </span>
                        <span>{option.label}</span>
                        <span className="option-arrow" aria-hidden="true">→</span>
                      </button>
                    ))
                  ) : (
                    <div className="no-results">
                      <strong>No matching options</strong>
                      <span>Try a shorter or different search term.</span>
                    </div>
                  )}
                </div>

                <footer className="dialog-footer">
                  <span>Selecting an item opens Jira in a new tab.</span>
                  <button type="button" onClick={closeDialog}>Cancel</button>
                </footer>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        :global(*) { box-sizing: border-box; }
        :global(body) { margin: 0; background: #f5f7f6; }
        :global(button), :global(input) { font: inherit; }
        .access-page {
          min-height: 100vh;
          padding: 64px 32px 88px;
          color: #12241f;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        .hero, .toolbar, .grid, .notice, .empty { width: min(1120px, 100%); margin-inline: auto; }
        .hero { margin-bottom: 34px; }
        .eyebrow {
          display: block; margin-bottom: 10px; color: #b66e14; font-size: 12px;
          font-weight: 750; letter-spacing: .12em; text-transform: uppercase;
        }
        h1 { margin: 0 0 12px; font-size: clamp(32px, 5vw, 44px); line-height: 1.08; letter-spacing: -.035em; }
        .hero p { max-width: 660px; margin: 0; color: #55645f; font-size: 16px; line-height: 1.65; }
        .toolbar { display: flex; align-items: center; gap: 18px; margin-bottom: 20px; }
        .search {
          position: relative; display: flex; align-items: center; width: min(430px, 100%);
          height: 46px; border: 1px solid #d8e0dd; border-radius: 12px; background: #fff;
          transition: border-color 160ms ease, box-shadow 160ms ease;
        }
        .search:focus-within { border-color: #6b8b80; box-shadow: 0 0 0 4px rgba(22,60,54,.10); }
        .search-icon { padding-left: 14px; color: #66746f; font-size: 23px; line-height: 1; transform: rotate(-20deg); }
        .search input { min-width: 0; flex: 1; height: 100%; border: 0; outline: 0; padding: 0 12px; color: #12241f; background: transparent; }
        .search input::placeholder { color: #89938f; }
        .search button, .notice button {
          width: 34px; height: 34px; margin-right: 5px; border: 0; border-radius: 8px;
          background: transparent; color: #66746f; cursor: pointer; font-size: 19px;
        }
        .search button:hover, .notice button:hover { background: #eef2f0; color: #163c36; }
        .app-count { margin-left: auto; color: #71807a; font-size: 13px; white-space: nowrap; }
        .notice {
          position: relative; display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 20px; padding: 12px 12px 12px 15px; border: 1px solid #e9c98e;
          border-radius: 12px; background: #fff8e9; color: #684a12; font-size: 14px;
        }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(245px, 1fr)); gap: 18px; }
        .card {
          display: flex; min-height: 270px; flex-direction: column; padding: 22px;
          border: 1px solid #dce3e0; border-radius: 16px; background: #fff;
          box-shadow: 0 2px 8px rgba(18,36,31,.035);
          transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
        }
        .card:hover { transform: translateY(-3px); border-color: #b8c7c1; box-shadow: 0 14px 34px rgba(18,36,31,.09); }
        .card:focus-within { border-color: #b97820; box-shadow: 0 0 0 3px rgba(185,120,32,.14), 0 14px 34px rgba(18,36,31,.08); }
        .card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
        .logo-tile, .mini-logo {
          position: relative; display: grid; place-items: center; overflow: hidden;
          border: 1px solid #e1e7e4; background: #f6f8f7;
        }
        .logo-tile { width: 54px; height: 54px; border-radius: 14px; }
        .logo-tile img { position: relative; width: 35px; height: 35px; object-fit: contain; }
        .logo-fallback { position: absolute; color: #163c36; font-size: 19px; font-weight: 750; }
        .badge {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 8px;
          border-radius: 999px; font-size: 11px; font-weight: 700;
        }
        .badge span { width: 6px; height: 6px; border-radius: 50%; }
        .badge.ready { background: #eaf5ef; color: #286145; }
        .badge.ready span { background: #3b9368; }
        .badge.soon { background: #f1f3f2; color: #69756f; }
        .badge.soon span { background: #9aa39f; }
        .category { color: #b06a13; font-size: 11px; font-weight: 750; letter-spacing: .055em; text-transform: uppercase; }
        .card h2 { margin: 6px 0 8px; font-size: 19px; letter-spacing: -.015em; }
        .card p { flex: 1; margin: 0 0 22px; color: #5b6964; font-size: 13.5px; line-height: 1.55; }
        .start-button {
          display: flex; align-items: center; justify-content: space-between; width: 100%;
          min-height: 44px; padding: 0 14px; border: 1px solid #163c36; border-radius: 10px;
          background: #163c36; color: #fff; cursor: pointer; font-weight: 700; font-size: 13.5px;
          transition: transform 140ms ease, background 140ms ease, box-shadow 140ms ease;
        }
        .start-button:hover:not(:disabled) { background: #0e2f2a; box-shadow: 0 7px 16px rgba(22,60,54,.2); }
        .start-button:active:not(:disabled) { transform: translateY(1px); }
        .start-button:disabled { justify-content: center; border-color: #d8dfdc; background: #f1f3f2; color: #8a9490; cursor: not-allowed; }
        button:focus-visible { outline: 3px solid rgba(185,120,32,.35); outline-offset: 2px; }
        .empty {
          display: grid; place-items: center; min-height: 260px; padding: 30px;
          border: 1px dashed #cbd5d1; border-radius: 16px; color: #65736e; text-align: center;
        }
        .empty strong { margin-bottom: 5px; color: #263b34; }
        .empty button { margin-top: 16px; border: 0; background: none; color: #98601a; cursor: pointer; font-weight: 700; }
        .overlay {
          position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 22px;
          background: rgba(12,29,24,.60); backdrop-filter: blur(4px); animation: fade-in 150ms ease-out;
        }
        .dialog {
          display: flex; width: min(580px, 100%); max-height: min(760px, 88vh); flex-direction: column;
          overflow: hidden; border: 1px solid rgba(255,255,255,.5); border-radius: 20px;
          background: #fff; box-shadow: 0 30px 80px rgba(0,0,0,.28); animation: rise-in 180ms ease-out;
        }
        .dialog-header { position: relative; padding: 24px 26px 16px; border-bottom: 1px solid #e6ebe9; }
        .dialog-brand { display: flex; align-items: center; gap: 9px; margin-bottom: 18px; color: #40514b; font-size: 13px; font-weight: 700; }
        .mini-logo { width: 30px; height: 30px; border-radius: 8px; }
        .mini-logo span { position: absolute; font-weight: 750; }
        .mini-logo img { position: relative; width: 20px; height: 20px; object-fit: contain; }
        .close {
          position: absolute; top: 21px; right: 22px; width: 36px; height: 36px;
          border: 0; border-radius: 9px; background: transparent; color: #5d6b66; cursor: pointer; font-size: 23px;
        }
        .close:hover { background: #f0f3f2; color: #163c36; }
        .dialog h2 { margin: 0 42px 8px 0; color: #12241f; font-size: 22px; letter-spacing: -.025em; }
        .dialog-header > p { margin: 0 0 20px; color: #5d6b66; font-size: 13.5px; line-height: 1.55; }
        .option-search { width: 100%; }
        .result-count { display: block; margin-top: 9px; color: #77827e; font-size: 12px; }
        .option-list { display: flex; min-height: 120px; flex-direction: column; gap: 8px; overflow-y: auto; padding: 14px 18px; }
        .option {
          display: grid; grid-template-columns: 36px 1fr auto; align-items: center; gap: 12px;
          flex-shrink: 0; width: 100%; min-height: 54px; padding: 8px 12px; border: 1px solid #e0e6e3;
          border-radius: 12px; background: #fff; color: #243a33; text-align: left; cursor: pointer;
          transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;
        }
        .option:hover { border-color: #afc2ba; background: #f3f7f5; transform: translateX(2px); }
        .option-mark {
          display: grid; width: 36px; height: 36px; place-items: center; border-radius: 9px;
          background: #e9f0ed; color: #163c36; font-size: 13px; font-weight: 800;
        }
        .option > span:nth-child(2) { font-size: 13.5px; font-weight: 650; line-height: 1.35; }
        .option-arrow { color: #6b7d76; font-size: 17px; transition: transform 140ms ease; }
        .option:hover .option-arrow { transform: translateX(2px); }
        .no-results { display: grid; place-items: center; min-height: 150px; color: #77827e; text-align: center; }
        .no-results strong { margin-bottom: 5px; color: #344840; }
        .no-results span { font-size: 13px; }
        .dialog-footer {
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          padding: 14px 24px; border-top: 1px solid #e6ebe9; background: #fafbfa;
        }
        .dialog-footer span { color: #74807b; font-size: 11.5px; }
        .dialog-footer button { border: 0; background: none; color: #44564f; cursor: pointer; font-size: 13px; font-weight: 700; }
        .preparing { display: grid; min-height: 410px; place-items: center; align-content: center; padding: 42px; text-align: center; }
        .spinner {
          width: 44px; height: 44px; margin-bottom: 22px; border: 4px solid #dbe5e1;
          border-top-color: #163c36; border-radius: 50%; animation: spin .7s linear infinite;
        }
        .preparing h2 { margin: 0 0 10px; }
        .preparing p { max-width: 400px; margin: 0 0 22px; color: #61706a; font-size: 13.5px; line-height: 1.55; }
        .selection { display: flex; gap: 8px; padding: 10px 14px; border-radius: 10px; background: #edf3f0; color: #456058; font-size: 13px; }
        .selection strong { color: #163c36; }
        .sr-only {
          position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
          overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
        }
        @keyframes fade-in { from { opacity: 0; } }
        @keyframes rise-in { from { opacity: 0; transform: translateY(8px) scale(.985); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 640px) {
          .access-page { padding: 42px 18px 64px; }
          .toolbar { align-items: stretch; flex-direction: column; gap: 8px; }
          .app-count { margin-left: 2px; }
          .grid { grid-template-columns: 1fr; }
          .card { min-height: 250px; }
          .overlay { align-items: end; padding: 0; }
          .dialog { width: 100%; max-height: 92vh; border-radius: 20px 20px 0 0; }
          .dialog-header { padding: 20px 18px 14px; }
          .close { top: 17px; right: 16px; }
          .dialog-footer { padding: 13px 18px; }
          .dialog-footer span { display: none; }
          .dialog-footer button { margin-left: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
        }
      `}</style>
    </main>
  );
}
