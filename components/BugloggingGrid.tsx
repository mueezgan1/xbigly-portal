"use client";

import { useState } from "react";
import {
  ShoppingCart,
  CreditCard,
  Package,
  Search,
  Heart,
  ClipboardList,
  Undo2,
  BadgePercent,
  PackageSearch,
  Star,
  Stethoscope,
  Pill,
  FileUp,
  CalendarCheck,
  HeartPulse,
  Video,
  FlaskConical,
  Gift,
  Wallet,
  Ticket,
  History,
  Truck,
  MapPin,
  Navigation,
  PackageCheck,
  User,
  LogIn,
  UserPlus,
  KeyRound,
  ShieldCheck,
  Bell,
  Settings,
  BadgeCheck,
  Store,
  Tag,
  Calculator,
  ShoppingBag,
  ScanLine,
  MonitorSmartphone,
  Server,
  Monitor,
  Plug,
  Palette,
  Shield,
  BarChart3,
  AlertTriangle,
  Cpu,
  LayoutDashboard,
  FileText,
  Download,
  Activity,
  PieChart,
  Workflow,
  MessageSquare,
  Users,
  Flame,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Feature = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  // Jira project ID and issue type ID — null means "not linked yet".
  jiraProjectId: string | null;
  jiraIssueTypeId: string | null;
  jiraAssigneeId?: string;
  jiraLabels?: string[];
  jiraEffortId?: string;
  // Override the default problem-type list for this specific feature.
  problemTypes?: string[];
};

type BusinessArea = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  features: Feature[];
};

type WizardStep =
  | "area"
  | "feature"
  | "problem"
  | "platform"
  | "severity"
  | "description"
  | "review";

const STEP_ORDER: WizardStep[] = [
  "area",
  "feature",
  "problem",
  "platform",
  "severity",
  "description",
  "review",
];

const STEP_LABELS: Record<WizardStep, string> = {
  area: "Business Area",
  feature: "Feature",
  problem: "Problem",
  platform: "Platform",
  severity: "Severity",
  description: "Description",
  review: "Review",
};

// ---------------------------------------------------------------------------
// Jira config (unchanged behaviour from the previous flat version)
// ---------------------------------------------------------------------------

const JIRA_DOMAIN = "https://dischem-it.atlassian.net";

// XBL IT Requests project — used as a sensible catch-all for areas that
// don't have their own dedicated Jira project mapped yet.
const IT_REQUESTS_PROJECT = "11609";
const IT_REQUESTS_ISSUETYPE = "11188";

const CATEGORY_SOFTWARE = "11470"; // customfield_11501 option — "Software"
const FLAGGED_IMPEDIMENT = "10019"; // customfield_10021 option — "Impediment"

const SEVERITY_PRIORITY: Record<string, string> = {
  Critical: "1",
  High: "2",
  Medium: "3",
  Low: "4",
};
const DEFAULT_PRIORITY = "3"; // Medium, if no severity picked

function todayAsJiraDate(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// ---------------------------------------------------------------------------
// Step 3 — default problem types (used unless a feature overrides them)
// ---------------------------------------------------------------------------

const DEFAULT_PROBLEM_TYPES = [
  "Doesn't load",
  "Application crashed",
  "Unexpected error",
  "Slow performance",
  "Incorrect information",
  "Button doesn't work",
  "Unable to save",
  "Unable to submit",
  "Login failed",
  "Payment failed",
  "Data missing",
  "Duplicate data",
  "Sync issue",
  "Security issue",
  "Layout issue",
  "Visual issue",
  "Other",
];

// ---------------------------------------------------------------------------
// Step 4 — platform (optional)
// ---------------------------------------------------------------------------

const PLATFORMS = [
  "Android",
  "iPhone",
  "Website",
  "Admin Portal",
  "API",
  "Back Office",
  "In Store Kiosk",
];

// ---------------------------------------------------------------------------
// Step 5 — severity (optional)
// ---------------------------------------------------------------------------

const SEVERITIES = ["Critical", "High", "Medium", "Low"];

// ---------------------------------------------------------------------------
// Data model — Business Area → Feature
// ---------------------------------------------------------------------------

const BUSINESS_AREAS: BusinessArea[] = [
  {
    id: "commerce",
    name: "Commerce",
    icon: ShoppingCart,
    description: "Shopping experience",
    features: [
      { id: "cart", name: "Cart", icon: ShoppingCart, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "checkout", name: "Checkout", icon: CreditCard, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "payment", name: "Payment", icon: Wallet, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "product-catalogue", name: "Product Catalogue", icon: Package, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "product-details", name: "Product Details", icon: FileText, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "commerce-search", name: "Search", icon: Search, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "wishlist", name: "Wishlist", icon: Heart, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "orders", name: "Orders", icon: ClipboardList, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "returns", name: "Returns", icon: Undo2, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "commerce-promotions", name: "Promotions", icon: BadgePercent, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "stock-availability", name: "Stock Availability", icon: PackageSearch, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "reviews", name: "Reviews", icon: Star, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
    ],
  },
  {
    id: "health",
    name: "Health",
    icon: Stethoscope,
    description: "Health services",
    features: [
      { id: "pharmacy", name: "Pharmacy", icon: Pill, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "script-upload", name: "Script Upload", icon: FileUp, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "clinic-booking", name: "Clinic Booking", icon: CalendarCheck, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "health-profile", name: "Health Profile", icon: HeartPulse, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "telehealth", name: "Telehealth", icon: Video, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "lab-results", name: "Lab Results", icon: FlaskConical, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
      { id: "medicine-availability", name: "Medicine Availability", icon: PackageSearch, description: "", jiraProjectId: "11738", jiraIssueTypeId: "10007" },
    ],
  },
  {
    id: "better-rewards",
    name: "Better Rewards",
    icon: Gift,
    description: "Loyalty programme",
    features: [
      { id: "rewards-balance", name: "Rewards Balance", icon: Wallet, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "points", name: "Points", icon: Star, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "membership", name: "Membership", icon: CreditCard, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "digital-card", name: "Digital Card", icon: CreditCard, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "br-promotions", name: "Promotions", icon: BadgePercent, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "vouchers", name: "Vouchers", icon: Ticket, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
      { id: "rewards-history", name: "Rewards History", icon: History, description: "", jiraProjectId: "10054", jiraIssueTypeId: "11308" },
    ],
  },
  {
    id: "delivery",
    name: "Delivery",
    icon: Truck,
    description: "Deliveries & fulfilment",
    features: [
      { id: "address", name: "Address", icon: MapPin, description: "", jiraProjectId: "11278", jiraIssueTypeId: "10007" },
      { id: "delivery-tracking", name: "Delivery Tracking", icon: Truck, description: "", jiraProjectId: "11705", jiraIssueTypeId: "10007" },
      { id: "delivery-slots", name: "Delivery Slots", icon: Truck, description: "", jiraProjectId: "11705", jiraIssueTypeId: "10007" },
      { id: "click-collect", name: "Click & Collect", icon: PackageCheck, description: "", jiraProjectId: "11705", jiraIssueTypeId: "10007" },
      { id: "fulfilment", name: "Fulfilment", icon: PackageCheck, description: "", jiraProjectId: "11705", jiraIssueTypeId: "10007" },
      { id: "store-locator", name: "Store Locator", icon: Navigation, description: "", jiraProjectId: "11278", jiraIssueTypeId: "10007" },
      { id: "courier-updates", name: "Courier Updates", icon: Truck, description: "", jiraProjectId: "11705", jiraIssueTypeId: "10007" },
    ],
  },
  {
    id: "customer",
    name: "Customer",
    icon: User,
    description: "Accounts & authentication",
    features: [
      { id: "login", name: "Login", icon: LogIn, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "sign-up", name: "Sign Up", icon: UserPlus, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "password-reset", name: "Password Reset", icon: KeyRound, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "otp-verification", name: "OTP Verification", icon: ShieldCheck, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "profile", name: "Profile", icon: User, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "customer-notifications", name: "Notifications", icon: Bell, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "customer-settings", name: "Settings", icon: Settings, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
      { id: "account-verification", name: "Account Verification", icon: BadgeCheck, description: "", jiraProjectId: "13332", jiraIssueTypeId: "12184" },
    ],
  },
  {
    id: "in-store",
    name: "In Store",
    icon: Store,
    description: "Store experiences",
    features: [
      { id: "future-kiosk", name: "Future Kiosk", icon: Store, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "price-checker", name: "Price Checker", icon: Tag, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "pos", name: "POS", icon: Calculator, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "self-checkout", name: "Self Checkout", icon: ShoppingBag, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "clinic-kiosk", name: "Clinic Kiosk", icon: Stethoscope, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "barcode-scanner", name: "Barcode Scanner", icon: ScanLine, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
      { id: "digital-screens", name: "Digital Screens", icon: MonitorSmartphone, description: "", jiraProjectId: "14398", jiraIssueTypeId: "10007" },
    ],
  },
  {
    id: "technical",
    name: "Technical",
    icon: Server,
    description: "Platform & infrastructure",
    features: [
      { id: "performance", name: "Performance", icon: Activity, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "frontend", name: "Frontend", icon: Monitor, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "backend", name: "Backend", icon: Server, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "api", name: "API", icon: Plug, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "ui", name: "UI", icon: Palette, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "security", name: "Security", icon: Shield, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "technical-analytics", name: "Analytics", icon: BarChart3, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "crash", name: "Crash", icon: AlertTriangle, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "infrastructure", name: "Infrastructure", icon: Cpu, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
    ],
  },
  {
    id: "reporting",
    name: "Reporting",
    icon: BarChart3,
    description: "Dashboards & analytics",
    features: [
      { id: "dashboards", name: "Dashboards", icon: LayoutDashboard, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "reports", name: "Reports", icon: FileText, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "exports", name: "Exports", icon: Download, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "metrics", name: "Metrics", icon: Activity, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "business-intelligence", name: "Business Intelligence", icon: PieChart, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
    ],
  },
  {
    id: "integrations",
    name: "Integrations",
    icon: Workflow,
    description: "External systems",
    features: [
      { id: "sap", name: "SAP", icon: Server, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "braze", name: "Braze", icon: MessageSquare, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "crm", name: "CRM", icon: Users, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "firebase", name: "Firebase", icon: Flame, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "google-maps", name: "Google Maps", icon: MapPin, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "push-notifications", name: "Push Notifications", icon: Bell, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "payment-gateway", name: "Payment Gateway", icon: CreditCard, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "loyalty-api", name: "Loyalty API", icon: Gift, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
    ],
  },
  {
    id: "other",
    name: "Other",
    icon: HelpCircle,
    description: "Couldn't find your issue",
    features: [
      { id: "general", name: "General / Other", icon: HelpCircle, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
    ],
  },
];

// ---------------------------------------------------------------------------
// Jira URL building — same fields/logic as the previous flat version, just
// fed by the wizard's collected answers instead of a single static object.
// ---------------------------------------------------------------------------

type WizardAnswers = {
  problem: string | null;
  platform: string | null;
  severity: string | null;
  summary: string;
  description: string;
  expected: string;
  actual: string;
  steps: string;
  notes: string;
};

function buildJiraUrl(area: BusinessArea, feature: Feature, answers: WizardAnswers): string {
  const descriptionParts = [
    `Business Area: ${area.name}`,
    `Feature: ${feature.name}`,
    answers.problem ? `Problem: ${answers.problem}` : null,
    answers.platform ? `Platform: ${answers.platform}` : null,
    "",
    answers.description ? `Description:\n${answers.description}` : null,
    answers.expected ? `Expected Behaviour:\n${answers.expected}` : null,
    answers.actual ? `Actual Behaviour:\n${answers.actual}` : null,
    answers.steps ? `Steps To Reproduce:\n${answers.steps}` : null,
    answers.notes ? `Additional Notes:\n${answers.notes}` : null,
  ].filter((line) => line !== null);

  const params = new URLSearchParams({
    pid: feature.jiraProjectId as string,
    issuetype: feature.jiraIssueTypeId as string,
    summary: answers.summary || `Bug report: ${feature.name}`,
    description: descriptionParts.join("\n"),
    priority: answers.severity
      ? SEVERITY_PRIORITY[answers.severity] ?? DEFAULT_PRIORITY
      : DEFAULT_PRIORITY,
  });

  params.set("customfield_10015", todayAsJiraDate());
  params.set("customfield_10021", FLAGGED_IMPEDIMENT);

  if (feature.jiraProjectId === "11609") {
    params.set("customfield_11501", CATEGORY_SOFTWARE);
  }
  if (feature.jiraAssigneeId) {
    params.set("assignee", feature.jiraAssigneeId);
  }
  if (feature.jiraLabels && feature.jiraLabels.length > 0) {
    for (const label of feature.jiraLabels) {
      params.append("labels", label);
    }
  }
  if (feature.jiraProjectId === "11279" && feature.jiraEffortId) {
    params.set("customfield_11768", feature.jiraEffortId);
  }

  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

function handleLogBug(area: BusinessArea, feature: Feature, answers: WizardAnswers) {
  if (!feature.jiraProjectId || !feature.jiraIssueTypeId) {
    alert(
      `The Jira link for "${feature.name}" isn't set up yet — project/issue type IDs are still missing.`
    );
    return;
  }
  window.open(buildJiraUrl(area, feature, answers), "_blank");
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

const EMPTY_ANSWERS: WizardAnswers = {
  problem: null,
  platform: null,
  severity: null,
  summary: "",
  description: "",
  expected: "",
  actual: "",
  steps: "",
  notes: "",
};

export default function BugloggingGrid() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedArea, setSelectedArea] = useState<BusinessArea | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [answers, setAnswers] = useState<WizardAnswers>(EMPTY_ANSWERS);

  const step = STEP_ORDER[stepIndex];

  function goTo(index: number) {
    setStepIndex(Math.max(0, Math.min(STEP_ORDER.length - 1, index)));
  }

  function reset() {
    setStepIndex(0);
    setSelectedArea(null);
    setSelectedFeature(null);
    setAnswers(EMPTY_ANSWERS);
  }

  function pickArea(area: BusinessArea) {
    setSelectedArea(area);
    setSelectedFeature(null);
    goTo(stepIndex + 1);
  }

  function pickFeature(feature: Feature) {
    setSelectedFeature(feature);
    goTo(stepIndex + 1);
  }

  function pickProblem(problem: string) {
    setAnswers((a) => ({ ...a, problem }));
    goTo(stepIndex + 1);
  }

  function pickPlatform(platform: string) {
    setAnswers((a) => ({ ...a, platform }));
    goTo(stepIndex + 1);
  }

  function pickSeverity(severity: string) {
    setAnswers((a) => ({ ...a, severity }));
    goTo(stepIndex + 1);
  }

  function handleCreateTicket() {
    if (!selectedArea || !selectedFeature) return;
    handleLogBug(selectedArea, selectedFeature, answers);
    reset();
  }

  const canGoNextFromDescription = answers.summary.trim().length > 0;

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Bug Logging</h1>
      <p style={styles.desc}>
        Work through a few quick questions and we'll route this to the right
        Jira project with everything pre-filled.
      </p>

      <ProgressBar currentIndex={stepIndex} />

      <div style={styles.stepBody} key={step}>
        {step === "area" && (
          <CardGrid>
            {BUSINESS_AREAS.map((area) => (
              <IconCard
                key={area.id}
                icon={area.icon}
                title={area.name}
                subtitle={area.description}
                onClick={() => pickArea(area)}
              />
            ))}
          </CardGrid>
        )}

        {step === "feature" && selectedArea && (
          <CardGrid>
            {selectedArea.features.map((feature) => (
              <IconCard
                key={feature.id}
                icon={feature.icon}
                title={feature.name}
                onClick={() => pickFeature(feature)}
              />
            ))}
          </CardGrid>
        )}

        {step === "problem" && selectedFeature && (
          <ChoiceList
            options={selectedFeature.problemTypes ?? DEFAULT_PROBLEM_TYPES}
            onPick={pickProblem}
          />
        )}

        {step === "platform" && (
          <>
            <SkipNote onSkip={() => goTo(stepIndex + 1)} />
            <ChoiceList options={PLATFORMS} onPick={pickPlatform} />
          </>
        )}

        {step === "severity" && (
          <>
            <SkipNote onSkip={() => goTo(stepIndex + 1)} />
            <ChoiceList options={SEVERITIES} onPick={pickSeverity} />
          </>
        )}

        {step === "description" && (
          <div style={styles.form}>
            <Field
              label="Summary *"
              value={answers.summary}
              onChange={(v) => setAnswers((a) => ({ ...a, summary: v }))}
              placeholder="One line describing the issue"
            />
            <Field
              label="Description"
              textarea
              value={answers.description}
              onChange={(v) => setAnswers((a) => ({ ...a, description: v }))}
            />
            <Field
              label="Expected Behaviour"
              textarea
              value={answers.expected}
              onChange={(v) => setAnswers((a) => ({ ...a, expected: v }))}
            />
            <Field
              label="Actual Behaviour"
              textarea
              value={answers.actual}
              onChange={(v) => setAnswers((a) => ({ ...a, actual: v }))}
            />
            <Field
              label="Steps To Reproduce"
              textarea
              value={answers.steps}
              onChange={(v) => setAnswers((a) => ({ ...a, steps: v }))}
            />
            <Field
              label="Additional Notes"
              textarea
              value={answers.notes}
              onChange={(v) => setAnswers((a) => ({ ...a, notes: v }))}
            />
            <div style={styles.navRow}>
              <BackButton onClick={() => goTo(stepIndex - 1)} />
              <button
                style={canGoNextFromDescription ? styles.nextButton : styles.nextButtonDisabled}
                disabled={!canGoNextFromDescription}
                onClick={() => goTo(stepIndex + 1)}
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {step === "review" && selectedArea && selectedFeature && (
          <div style={styles.review}>
            <ReviewRow label="Business Area" value={selectedArea.name} />
            <ReviewRow label="Feature" value={selectedFeature.name} />
            <ReviewRow label="Problem" value={answers.problem ?? "—"} />
            <ReviewRow label="Platform" value={answers.platform ?? "—"} />
            <ReviewRow label="Severity" value={answers.severity ?? "—"} />
            <ReviewRow label="Summary" value={answers.summary} />
            {answers.description && (
              <ReviewRow label="Description" value={answers.description} />
            )}
            <div style={styles.navRow}>
              <BackButton onClick={() => goTo(stepIndex - 1)} />
              <button style={styles.nextButton} onClick={handleCreateTicket}>
                Create Jira Ticket
              </button>
            </div>
          </div>
        )}

        {step !== "description" && step !== "review" && stepIndex > 0 && (
          <div style={styles.navRow}>
            <BackButton onClick={() => goTo(stepIndex - 1)} />
          </div>
        )}
      </div>

      <style>{`
        .icon-card {
          transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
        }
        .icon-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px rgba(22, 60, 54, 0.10);
          border-color: #C9D6D1;
        }
        .choice-btn:hover {
          background: #EAF1EE;
        }
      `}</style>
    </main>
  );
}

// ---------------------------------------------------------------------------
// Small building-block components
// ---------------------------------------------------------------------------

function ProgressBar({ currentIndex }: { currentIndex: number }) {
  return (
    <div style={styles.progressWrap}>
      {STEP_ORDER.map((s, i) => (
        <div key={s} style={styles.progressItem}>
          <div
            style={{
              ...styles.progressDot,
              background: i <= currentIndex ? "#163C36" : "#E1E5EA",
            }}
          />
          <span
            style={{
              ...styles.progressLabel,
              color: i <= currentIndex ? "#163C36" : "#9AA6A1",
              fontWeight: i === currentIndex ? 700 : 500,
            }}
          >
            {STEP_LABELS[s]}
          </span>
          {i < STEP_ORDER.length - 1 && <div style={styles.progressLine} />}
        </div>
      ))}
    </div>
  );
}

function CardGrid({ children }: { children: React.ReactNode }) {
  return <div style={styles.grid}>{children}</div>;
}

function IconCard({
  icon: Icon,
  title,
  subtitle,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  onClick: () => void;
}) {
  return (
    <button className="icon-card" style={styles.card} onClick={onClick}>
      <div style={styles.iconBackdrop}>
        <Icon size={30} color="#163C36" />
      </div>
      <h3 style={styles.cardTitle}>{title}</h3>
      {subtitle && <p style={styles.cardSubtitle}>{subtitle}</p>}
    </button>
  );
}

function ChoiceList({
  options,
  onPick,
}: {
  options: string[];
  onPick: (value: string) => void;
}) {
  return (
    <div style={styles.choiceGrid}>
      {options.map((opt) => (
        <button
          key={opt}
          className="choice-btn"
          style={styles.choiceButton}
          onClick={() => onPick(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

function SkipNote({ onSkip }: { onSkip: () => void }) {
  return (
    <div style={styles.skipRow}>
      <span style={styles.skipText}>This step is optional.</span>
      <button style={styles.skipButton} onClick={onSkip}>
        Skip
      </button>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button style={styles.backButton} onClick={onClick}>
      <ArrowLeft size={16} /> Back
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <div style={styles.fieldWrap}>
      <label style={styles.fieldLabel}>{label}</label>
      {textarea ? (
        <textarea
          style={styles.textarea}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          style={styles.input}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={styles.reviewRow}>
      <span style={styles.reviewLabel}>{label}</span>
      <span style={styles.reviewValue}>{value}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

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
    marginBottom: 28,
    maxWidth: 560,
    lineHeight: 1.5,
  },
  progressWrap: {
    display: "flex",
    alignItems: "center",
    marginBottom: 40,
    flexWrap: "wrap",
    gap: 4,
  },
  progressItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    flexShrink: 0,
  },
  progressLabel: {
    fontSize: 12.5,
    whiteSpace: "nowrap",
  },
  progressLine: {
    width: 28,
    height: 1,
    background: "#E1E5EA",
    margin: "0 6px",
  },
  stepBody: {
    minHeight: 200,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 16,
  },
  card: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 14,
    padding: "22px 18px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxShadow: "0 1px 2px rgba(22, 60, 54, 0.04)",
    cursor: "pointer",
    textAlign: "left",
    font: "inherit",
  },
  iconBackdrop: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 30%, #EEF5F1 0%, #E3EDE7 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: 600,
    color: "#163C36",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12.5,
    color: "#55606C",
  },
  choiceGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 10,
    marginBottom: 20,
  },
  choiceButton: {
    background: "#F4F7F5",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: "12px 14px",
    fontSize: 13.5,
    fontWeight: 500,
    color: "#163C36",
    cursor: "pointer",
    textAlign: "left",
    transition: "background 0.15s ease",
  },
  skipRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  skipText: {
    fontSize: 13,
    color: "#8A9199",
  },
  skipButton: {
    background: "none",
    border: "1px solid #E1E5EA",
    borderRadius: 999,
    padding: "5px 14px",
    fontSize: 12.5,
    color: "#163C36",
    cursor: "pointer",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    maxWidth: 560,
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: "#163C36",
  },
  input: {
    border: "1px solid #E1E5EA",
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: 13.5,
    outline: "none",
  },
  textarea: {
    border: "1px solid #E1E5EA",
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: 13.5,
    outline: "none",
    minHeight: 70,
    resize: "vertical",
    fontFamily: "inherit",
  },
  navRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  backButton: {
    background: "none",
    border: "1px solid #E1E5EA",
    borderRadius: 999,
    padding: "10px 16px",
    fontSize: 13.5,
    fontWeight: 600,
    color: "#163C36",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  nextButton: {
    background: "#163C36",
    color: "#fff",
    border: "none",
    borderRadius: 999,
    padding: "10px 18px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  nextButtonDisabled: {
    background: "#C9D6D1",
    color: "#fff",
    border: "none",
    borderRadius: 999,
    padding: "10px 18px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "not-allowed",
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  review: {
    maxWidth: 560,
  },
  reviewRow: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: "10px 0",
    borderBottom: "1px solid #F0F2F1",
  },
  reviewLabel: {
    fontSize: 12,
    color: "#8A9199",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.03em",
  },
  reviewValue: {
    fontSize: 14,
    color: "#12241F",
    whiteSpace: "pre-wrap",
  },
};
