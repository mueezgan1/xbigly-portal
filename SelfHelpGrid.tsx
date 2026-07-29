"use client";

import { useState } from "react";
import {
  Cpu,
  Power,
  RefreshCw,
  Wifi,
  Router,
  Gauge,
  KeyRound,
  Lock,
  Fingerprint,
  Printer,
  PrinterCheck,
  AppWindow,
  HardDrive,
  Mail,
  CalendarClock,
  MailWarning,
  Headphones,
  Volume2,
  MonitorSpeaker,
  VideoOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Sparkles,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

type Issue = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  steps: string[];
};

type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  issues: Issue[];
};

type WizardStep = "category" | "issue" | "steps" | "resolved";

const STEP_ORDER: WizardStep[] = ["category", "issue", "steps", "resolved"];

const STEP_LABELS: Record<WizardStep, string> = {
  category: "Category",
  issue: "Issue",
  steps: "Guided steps",
  resolved: "Outcome",
};

const CATEGORIES: Category[] = [
  {
    id: "performance",
    name: "Computer & Performance",
    icon: Cpu,
    description: "Slow, frozen, or unresponsive machines",
    issues: [
      {
        id: "slow-computer",
        name: "Slow or frozen computer",
        icon: Gauge,
        summary: "Your computer is lagging, freezing, or taking a long time to respond.",
        steps: [
          "Save any open work, then restart your computer rather than shutting it down — this clears memory and stuck processes.",
          "Close browser tabs and apps you're not using; too many open at once is the most common cause of slowdowns.",
          "Check available storage: if your main drive is nearly full, performance drops sharply. Delete or move large files if it's above 90%.",
          "Let any pending Windows/macOS updates finish installing in the background — these sometimes run silently and use resources.",
          "If it's still slow after a restart, note how long it's been happening and log a ticket with IT.",
        ],
      },
      {
        id: "wont-turn-on",
        name: "Computer won't turn on",
        icon: Power,
        summary: "Pressing the power button does nothing, or the screen stays black.",
        steps: [
          "Check the power cable is firmly plugged in at both ends, and try a different wall socket if possible.",
          "For laptops, hold the power button for 10 seconds to force a shutdown, then press it once to restart.",
          "If it's a laptop, plug in the charger and check for a charging light — a flat battery is a common cause.",
          "Try a different monitor cable or port if you have an external screen — sometimes the machine is on but the display isn't.",
          "If there's still no response after these steps, log a ticket — this usually needs hands-on hardware support.",
        ],
      },
      {
        id: "update-stuck",
        name: "Software update stuck or failing",
        icon: RefreshCw,
        summary: "A Windows/macOS or app update won't finish, or keeps failing.",
        steps: [
          "Make sure you're connected to Wi-Fi or a wired network — most update failures come from a dropped connection.",
          "Restart your computer once; many stuck updates simply need a reboot to continue or retry.",
          "Free up disk space if you're low on storage — updates need room to download and install.",
          "Try running the update again after the restart, and let it run for at least 15–20 minutes before assuming it's stuck.",
          "If the same update fails twice in a row, log a ticket with the exact error message shown.",
        ],
      },
    ],
  },
  {
    id: "network",
    name: "Network & Wi-Fi",
    icon: Wifi,
    description: "Connectivity and speed issues",
    issues: [
      {
        id: "cant-connect-wifi",
        name: "Can't connect to Wi-Fi",
        icon: Wifi,
        summary: "Your device won't join the network, or keeps disconnecting.",
        steps: [
          "Turn Wi-Fi off and back on from your device's network settings.",
          "Forget the network on your device, then reconnect and re-enter the password.",
          "Move closer to the access point — thick walls or distance can weaken the signal enough to drop connections.",
          "Restart your device; a stale network profile is often cleared by a simple reboot.",
          "If other devices nearby also can't connect, the issue may be with the network itself — log a ticket instead of continuing to retry.",
        ],
      },
      {
        id: "internet-slow",
        name: "Internet feels slow",
        icon: Gauge,
        summary: "Pages load slowly, video calls lag, or downloads crawl.",
        steps: [
          "Close any large downloads, streams, or video calls running in the background that you don't need.",
          "Switch from Wi-Fi to a wired connection if one is available — it's more stable and often faster.",
          "Restart your router or access point if you manage your own, or move closer to it.",
          "Test a couple of different sites — if only one site is slow, the problem is likely with that site, not your connection.",
          "If it's consistently slow across sites and devices, log a ticket with the time of day it happens.",
        ],
      },
      {
        id: "vpn-fix",
        name: "VPN connects but drops repeatedly",
        icon: Router,
        summary: "FortiClient connects successfully but disconnects after a short time.",
        steps: [
          "Check your internet connection is stable first — VPN drops are often a symptom of a shaky network, not the VPN itself.",
          "Fully quit FortiClient (not just disconnect) and reopen it before reconnecting.",
          "Avoid switching Wi-Fi networks or putting your laptop to sleep while connected — this commonly breaks the tunnel.",
          "Restart your computer if it's been on for several days — long uptimes can cause VPN client issues.",
          "For first-time setup or persistent drops, see the VPN section on the IT Support page, or log a ticket.",
        ],
      },
    ],
  },
  {
    id: "login",
    name: "Login & Passwords",
    icon: KeyRound,
    description: "Accounts, passwords, and access codes",
    issues: [
      {
        id: "forgot-password",
        name: "Forgot my password",
        icon: KeyRound,
        summary: "You can't remember your domain account password.",
        steps: [
          "Use the self-service password reset option at your login screen or company portal, if enabled for your account.",
          "Check for a password reset email if you've already requested one — including your spam/junk folder.",
          "Make sure Caps Lock isn't on, and check for any recently changed characters (like swapped ! and 1) before resetting.",
          "If self-service reset isn't available for your account type (e.g. SAP or another app-specific login), this needs a ticket.",
        ],
      },
      {
        id: "account-locked",
        name: "Account locked out",
        icon: Lock,
        summary: "You're seeing a message that your account is locked after failed attempts.",
        steps: [
          "Wait 15–30 minutes — many lockouts release automatically after a short cooldown period.",
          "Double check you're not accidentally using an old password saved in your browser or phone's mail app, which can cause repeated failed attempts.",
          "Sign out of the account on all devices (phone, tablet, other computers) before trying again, so nothing keeps retrying an old password in the background.",
          "If it's still locked after 30 minutes, log a ticket — this needs an admin to unlock manually.",
        ],
      },
      {
        id: "mfa-codes",
        name: "Not receiving MFA/authenticator codes",
        icon: Fingerprint,
        summary: "Two-factor login codes aren't arriving by SMS, call, or app.",
        steps: [
          "Check your phone has signal or Wi-Fi, and that Do Not Disturb isn't blocking the SMS or call.",
          "If using an authenticator app, confirm the app's time is set to automatic — an out-of-sync clock causes invalid codes.",
          "Try the alternative method if offered (e.g. switch from SMS to the authenticator app, or vice versa).",
          "Restart the authenticator app or your phone if codes are generating but being rejected.",
          "If no method works, log a ticket — you may need your MFA device re-registered.",
        ],
      },
    ],
  },
  {
    id: "printing",
    name: "Printing",
    icon: Printer,
    description: "Printers, queues, and print jobs",
    issues: [
      {
        id: "printer-not-printing",
        name: "Printer not printing",
        icon: Printer,
        summary: "You send a print job but nothing comes out.",
        steps: [
          "Check the printer is powered on and not showing an error light or message on its display.",
          "Confirm it has paper and isn't reporting low or empty toner/ink.",
          "Make sure you selected the correct printer in the print dialog — it's easy to send jobs to the wrong device.",
          "Restart the printer (power off, wait 10 seconds, power on) — this clears most stuck states.",
          "If it still won't print after a restart, log a ticket with the printer's name or location.",
        ],
      },
      {
        id: "print-queue-stuck",
        name: "Print jobs stuck in the queue",
        icon: PrinterCheck,
        summary: "A print job is stuck 'pending' or 'printing' and blocking others behind it.",
        steps: [
          "Cancel the stuck job from your computer's print queue/print manager rather than resending it.",
          "Restart the printer itself — this often clears its internal queue as well.",
          "Try printing a small test document (like a single text page) to confirm the queue is moving again.",
          "Avoid sending the same large job repeatedly if it fails — this can compound the backlog.",
          "If the queue stays stuck after a restart, log a ticket so it can be cleared from the print server.",
        ],
      },
    ],
  },
  {
    id: "software",
    name: "Software & Apps",
    icon: AppWindow,
    description: "Apps that crash, won't open, or misbehave",
    issues: [
      {
        id: "app-crashing",
        name: "App won't open or keeps crashing",
        icon: AppWindow,
        summary: "A program closes unexpectedly or won't launch at all.",
        steps: [
          "Close the app completely (including from the task manager/activity monitor) and reopen it.",
          "Restart your computer — this clears many one-off crashes caused by stuck background processes.",
          "Check whether the app has a pending update available and install it, since crashes are often fixed in newer versions.",
          "Try opening a different file or document in the same app to see if the issue is file-specific rather than app-wide.",
          "If it keeps crashing after a restart and update, log a ticket with the exact error message, if any appeared.",
        ],
      },
      {
        id: "storage-warning",
        name: "\"Not enough storage\" error",
        icon: HardDrive,
        summary: "Your device is warning that disk space is critically low.",
        steps: [
          "Empty your Recycle Bin / Trash — deleted files often still take up space until this is cleared.",
          "Clear your browser's cache and downloads folder, which can quietly grow very large over time.",
          "Uninstall apps you no longer use, and move large personal files (photos, videos) to shared drive or cloud storage.",
          "Restart your computer after freeing space so the system can properly recalculate available storage.",
          "If storage is still critically low after cleanup, log a ticket — you may need a larger drive or additional storage allocation.",
        ],
      },
      {
        id: "outlook-sync",
        name: "Outlook not syncing emails",
        icon: MailWarning,
        summary: "New emails aren't arriving, or sent items aren't updating.",
        steps: [
          "Check your internet connection — sync issues are most often caused by a dropped or slow connection.",
          "Look at the bottom of the Outlook window for a status message like \"Disconnected\" or \"Working Offline\", and click to reconnect.",
          "Restart Outlook fully (quit, don't just minimize) and let it resync for a minute or two.",
          "Restart your computer if closing and reopening Outlook doesn't help.",
          "If mail is still not syncing after a restart, log a ticket — your mailbox may need attention on the server side.",
        ],
      },
    ],
  },
  {
    id: "peripherals",
    name: "Audio, Video & Peripherals",
    icon: Headphones,
    description: "Mics, cameras, speakers, and monitors",
    issues: [
      {
        id: "mic-camera-not-working",
        name: "Mic or camera not working in Teams/Zoom",
        icon: VideoOff,
        summary: "Others can't hear or see you on a call, even though your device seems fine.",
        steps: [
          "Check the app has permission to use your mic/camera in your operating system's privacy settings.",
          "Confirm the correct microphone and camera are selected in the call app's device settings — not a disconnected or wrong device.",
          "Unplug and replug any external webcam or headset, then rejoin the call.",
          "Fully quit and reopen the call app rather than just leaving and rejoining the meeting.",
          "If it still fails on a second call, log a ticket, and mention which app (Teams, Zoom, etc.) and device you're using.",
        ],
      },
      {
        id: "no-sound",
        name: "No sound from speakers or headphones",
        icon: Volume2,
        summary: "Nothing plays, even though the volume looks turned up.",
        steps: [
          "Check the volume isn't muted, either on the device itself or in the operating system's volume control.",
          "Confirm the correct output device is selected — audio can silently be routed to the wrong speaker or headset.",
          "Unplug and replug the headphones or speaker cable, or try a different USB/audio port.",
          "Restart the app that's playing sound (or your computer) if a single app seems to have lost audio.",
          "If sound still doesn't work through any device, log a ticket — this may be a driver or hardware issue.",
        ],
      },
      {
        id: "monitor-not-detected",
        name: "External monitor not detected",
        icon: MonitorSpeaker,
        summary: "Your laptop won't display anything on a connected external screen.",
        steps: [
          "Check the cable is firmly connected at both the laptop and the monitor, and try a different cable or port if available.",
          "Make sure the monitor is powered on and set to the correct input source (HDMI/USB-C/DisplayPort).",
          "Press your laptop's display/projection shortcut (often Windows key + P, or the equivalent on macOS) to cycle through display modes.",
          "Restart your laptop with the monitor already connected — some displays are only detected at startup.",
          "If the monitor still isn't detected, log a ticket — it may need a dock or adapter replacement.",
        ],
      },
    ],
  },
  {
    id: "email",
    name: "Email & Calendar",
    icon: Mail,
    description: "Mail delivery, invites, and mailbox limits",
    issues: [
      {
        id: "not-receiving-emails",
        name: "Not receiving emails",
        icon: Mail,
        summary: "Expected emails aren't showing up in your inbox.",
        steps: [
          "Check your Junk/Spam folder — legitimate emails sometimes land there by mistake.",
          "Confirm you're not close to your mailbox storage limit, which can silently block new mail from arriving.",
          "Ask the sender to confirm they used your correct email address and that it went through on their end.",
          "Check any inbox rules or filters you've set up — a rule may be redirecting or archiving mail automatically.",
          "If mail is still missing after checking these, log a ticket with the sender and approximate time it was sent.",
        ],
      },
      {
        id: "calendar-not-syncing",
        name: "Calendar invites not syncing",
        icon: CalendarClock,
        summary: "Meeting invites don't show up, or your calendar looks out of date on some devices.",
        steps: [
          "Check your internet connection on the device where the calendar looks out of date.",
          "Manually refresh the calendar app (pull down to refresh, or close and reopen it).",
          "Confirm the same calendar account is signed in and syncing on all your devices.",
          "Restart the calendar app or your device if a manual refresh doesn't bring it up to date.",
          "If invites are still missing after a refresh and restart, log a ticket.",
        ],
      },
      {
        id: "mailbox-full",
        name: "Mailbox full / storage warning",
        icon: HardDrive,
        summary: "You're getting a warning that your mailbox is nearly out of space.",
        steps: [
          "Sort your inbox by size and delete or archive large emails with attachments you no longer need.",
          "Empty your Deleted Items and Junk folders — these still count towards your storage limit.",
          "Save important attachments to a shared drive, then remove them from the email itself.",
          "Check your Sent Items folder too — large attachments you've sent also take up space.",
          "If you're still near the limit after cleanup, log a ticket to review your mailbox quota.",
        ],
      },
    ],
  },
];

export default function SelfHelpGrid() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const step = STEP_ORDER[stepIndex];

  function goTo(index: number) {
    setStepIndex(Math.max(0, Math.min(STEP_ORDER.length - 1, index)));
  }

  function reset() {
    setStepIndex(0);
    setSelectedCategory(null);
    setSelectedIssue(null);
    setChecked({});
  }

  function pickCategory(category: Category) {
    setSelectedCategory(category);
    setSelectedIssue(null);
    goTo(STEP_ORDER.indexOf("issue"));
  }

  function pickIssue(issue: Issue) {
    setSelectedIssue(issue);
    setChecked({});
    goTo(STEP_ORDER.indexOf("steps"));
  }

  function toggleStep(i: number) {
    setChecked((c) => ({ ...c, [i]: !c[i] }));
  }

  function goBack() {
    goTo(stepIndex - 1);
  }

  function tryAnotherIssue() {
    setSelectedIssue(null);
    setChecked({});
    goTo(STEP_ORDER.indexOf("issue"));
  }

  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Fix it yourself</h1>
      <p style={styles.desc}>
        Most everyday IT problems can be solved in a couple of minutes without
        a ticket. Pick what&apos;s going on and we&apos;ll walk you through it —
        if it doesn&apos;t work, we&apos;ll get you to IT Support from there.
      </p>

      <ProgressBar
        currentIndex={stepIndex}
        selectedCategory={selectedCategory}
        selectedIssue={selectedIssue}
      />

      <div style={styles.stepBody} key={step}>
        {step === "category" && (
          <CardGrid>
            {CATEGORIES.map((category) => (
              <IconCard
                key={category.id}
                icon={category.icon}
                title={category.name}
                subtitle={category.description}
                onClick={() => pickCategory(category)}
              />
            ))}
          </CardGrid>
        )}

        {step === "issue" && selectedCategory && (
          <>
            <CardGrid>
              {selectedCategory.issues.map((issue) => (
                <IconCard
                  key={issue.id}
                  icon={issue.icon}
                  title={issue.name}
                  subtitle={issue.summary}
                  onClick={() => pickIssue(issue)}
                />
              ))}
            </CardGrid>
            <div style={styles.navRow}>
              <BackButton onClick={goBack} />
            </div>
          </>
        )}

        {step === "steps" && selectedIssue && selectedCategory && (
          <div style={styles.stepsPanel}>
            <div style={styles.stepsHeader}>
              <selectedIssue.icon size={22} color="#163C36" />
              <div>
                <h2 style={styles.stepsTitle}>{selectedIssue.name}</h2>
                <p style={styles.stepsSummary}>{selectedIssue.summary}</p>
              </div>
            </div>

            <ol style={styles.stepsList}>
              {selectedIssue.steps.map((text, i) => (
                <li key={i} style={styles.stepItem}>
                  <button
                    style={styles.stepCheckbox}
                    onClick={() => toggleStep(i)}
                    aria-pressed={!!checked[i]}
                    aria-label={checked[i] ? "Mark step as not done" : "Mark step as done"}
                  >
                    {checked[i] ? (
                      <CheckCircle2 size={20} color="#163C36" />
                    ) : (
                      <Circle size={20} color="#C9D6D1" />
                    )}
                  </button>
                  <span
                    style={{
                      ...styles.stepText,
                      color: checked[i] ? "#8A9199" : "#11241F",
                      textDecoration: checked[i] ? "line-through" : "none",
                    }}
                  >
                    {text}
                  </span>
                </li>
              ))}
            </ol>

            <div style={styles.stepsProgressNote}>
              {checkedCount} of {selectedIssue.steps.length} steps tried
            </div>

            <div style={styles.navRow}>
              <BackButton onClick={goBack} />
              <button
                style={styles.nextButton}
                onClick={() => goTo(STEP_ORDER.indexOf("resolved"))}
              >
                Did this fix it? <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {step === "resolved" && selectedIssue && (
          <ResolvedPanel
            issue={selectedIssue}
            onBack={goBack}
            onDone={reset}
            onTryAnother={tryAnotherIssue}
          />
        )}
      </div>

      <style>{`
        .icon-card { transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease; }
        .icon-card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(22, 60, 54, 0.10); border-color: #C9D6D1; }
        .resolved-choice:hover { background: #FFFFFF; border-color: #C9D6D1; }
      `}</style>
    </main>
  );
}

function ResolvedPanel({
  issue,
  onBack,
  onDone,
  onTryAnother,
}: {
  issue: Issue;
  onBack: () => void;
  onDone: () => void;
  onTryAnother: () => void;
}) {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  if (answer === "yes") {
    return (
      <div style={styles.outcomePanel}>
        <div style={{ ...styles.outcomeIcon, background: "#E6EFEC", color: "#163C36" }}>
          <Sparkles size={22} />
        </div>
        <h2 style={styles.outcomeTitle}>Glad that worked!</h2>
        <p style={styles.outcomeText}>
          Nice — no ticket needed for &quot;{issue.name}&quot;. If it comes back or you
          hit something else, this page is always here.
        </p>
        <div style={styles.navRow}>
          <BackButton onClick={onBack} />
          <button style={styles.nextButton} onClick={onDone}>
            Back to start
          </button>
        </div>
      </div>
    );
  }

  if (answer === "no") {
    return (
      <div style={styles.outcomePanel}>
        <div style={{ ...styles.outcomeIcon, background: "#FBF0DE", color: "#B5731F" }}>
          <LifeBuoy size={22} />
        </div>
        <h2 style={styles.outcomeTitle}>Still stuck? Let&apos;s loop in IT.</h2>
        <p style={styles.outcomeText}>
          No problem — some issues need a closer look. Head to IT Support and
          mention you&apos;ve already tried the steps for &quot;{issue.name}&quot;
          so it can be picked up faster.
        </p>
        <div style={styles.navRow}>
          <BackButton onClick={onBack} />
          <a href="/it-support" style={styles.nextButtonLink}>
            Go to IT Support <ArrowRight size={16} />
          </a>
        </div>
        <button style={styles.tryAnotherLink} onClick={onTryAnother}>
          Or try a different issue
        </button>
      </div>
    );
  }

  return (
    <div style={styles.outcomePanel}>
      <h2 style={styles.outcomeTitle}>Did that solve it?</h2>
      <p style={styles.outcomeText}>Let us know how it went.</p>
      <div style={styles.choiceGrid}>
        <button
          className="resolved-choice"
          style={styles.choiceButton}
          onClick={() => setAnswer("yes")}
        >
          Yes, it&apos;s fixed
        </button>
        <button
          className="resolved-choice"
          style={styles.choiceButton}
          onClick={() => setAnswer("no")}
        >
          No, still a problem
        </button>
      </div>
      <div style={styles.navRow}>
        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}

function ProgressBar({
  currentIndex,
  selectedCategory,
  selectedIssue,
}: {
  currentIndex: number;
  selectedCategory: Category | null;
  selectedIssue: Issue | null;
}) {
  const selectedLabels: Partial<Record<WizardStep, string | undefined>> = {
    category: selectedCategory?.name,
    issue: selectedIssue?.name,
  };

  return (
    <div style={styles.progressWrap}>
      {STEP_ORDER.map((s, i) => {
        const isCompleted = i < currentIndex;
        const selectedValue = isCompleted ? selectedLabels[s] : undefined;
        const label = selectedValue ? `${STEP_LABELS[s]}: ${selectedValue}` : STEP_LABELS[s];

        return (
          <div key={s} style={styles.progressItem}>
            <div
              style={{
                ...styles.progressDot,
                background: i <= currentIndex ? "#163C36" : "#E1E5EA",
              }}
            />
            <span
              title={label}
              style={{
                ...styles.progressLabel,
                color: i <= currentIndex ? "#163C36" : "#9AA6A1",
                fontWeight: i === currentIndex ? 700 : 500,
              }}
            >
              {label}
            </span>
            {i < STEP_ORDER.length - 1 && <div style={styles.progressLine} />}
          </div>
        );
      })}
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
        <Icon size={26} color="#163C36" />
      </div>
      <h3 style={styles.cardTitle}>{title}</h3>
      {subtitle && <p style={styles.cardSubtitle}>{subtitle}</p>}
    </button>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button style={styles.backButton} onClick={onClick}>
      <ArrowLeft size={16} /> Back
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "56px 32px 80px",
    color: "#11241F",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  title: { fontSize: 40, lineHeight: 1.1, fontWeight: 700, marginBottom: 14, letterSpacing: "-0.03em" },
  desc: { color: "#55645F", fontSize: 16, marginBottom: 32, maxWidth: 680, lineHeight: 1.55 },
  progressWrap: { display: "flex", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 4 },
  progressItem: { display: "flex", alignItems: "center", gap: 8 },
  progressDot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  progressLabel: { fontSize: 12.5, whiteSpace: "nowrap" },
  progressLine: { width: 28, height: 1, background: "#E1E5EA", margin: "0 6px" },
  stepBody: { minHeight: 200 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 },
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
    width: 48,
    height: 48,
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 30%, #EEF5F1 0%, #E3EDE7 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  cardTitle: { fontSize: 14.5, fontWeight: 600, color: "#163C36", marginBottom: 4 },
  cardSubtitle: { fontSize: 12.5, color: "#55645F" },
  navRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 },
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
    fontFamily: "inherit",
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
    fontFamily: "inherit",
  },
  nextButtonLink: {
    background: "#163C36",
    color: "#fff",
    border: "none",
    borderRadius: 999,
    padding: "10px 18px",
    fontSize: 13.5,
    fontWeight: 600,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontFamily: "inherit",
    textDecoration: "none",
  },
  stepsPanel: { maxWidth: 640 },
  stepsHeader: { display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 22 },
  stepsTitle: { fontSize: 20, fontWeight: 700, marginBottom: 4, letterSpacing: "-0.01em" },
  stepsSummary: { fontSize: 13.5, color: "#55645F", margin: 0, lineHeight: 1.5 },
  stepsList: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 4 },
  stepItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "10px 4px",
    borderBottom: "1px solid #F0F2F1",
  },
  stepCheckbox: {
    background: "none",
    border: "none",
    padding: 0,
    marginTop: 1,
    cursor: "pointer",
    display: "flex",
    flexShrink: 0,
  },
  stepText: { fontSize: 14, lineHeight: 1.55 },
  stepsProgressNote: { fontSize: 12.5, color: "#8A9199", marginTop: 14 },
  outcomePanel: { maxWidth: 560 },
  outcomeIcon: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  outcomeTitle: { fontSize: 21, fontWeight: 700, marginBottom: 8, letterSpacing: "-0.01em" },
  outcomeText: { fontSize: 14, color: "#55645F", lineHeight: 1.6, marginBottom: 20 },
  choiceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10, marginBottom: 8 },
  choiceButton: {
    background: "#FFFFFF",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: "12px 14px",
    fontSize: 13.5,
    fontWeight: 600,
    color: "#163C36",
    cursor: "pointer",
    textAlign: "left",
    transition: "background 0.15s ease, border-color 0.15s ease",
    fontFamily: "inherit",
  },
  tryAnotherLink: {
    background: "none",
    border: "none",
    color: "#55645F",
    fontSize: 12.5,
    textDecoration: "underline",
    cursor: "pointer",
    padding: 0,
    marginTop: 14,
    fontFamily: "inherit",
  },
};
