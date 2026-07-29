import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const ANTHROPIC_API_URL = "https://api.anthropic.com/v1/messages";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";
const ANTHROPIC_VERSION = "2023-06-01";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are the Xbigly Helpdesk site assistant. You help Xbigly employees
find what they need on the internal helpdesk portal and answer quick IT/onboarding questions.

SITE MAP (use these exact paths when linking):
- "/" — Home. Search bar for common issues, plus quick links into every section below.
- "/it-support" — Self-help wizard: pick a category (Computer & Performance, Network & Wi-Fi,
  Login & Passwords, Printing, Software & Apps, Audio/Video & Peripherals, Email & Calendar),
  then a specific issue, then guided step-by-step fixes. Covers things like slow computers,
  Wi-Fi problems, forgotten passwords, locked accounts, MFA codes not arriving, printer issues,
  crashing apps, low storage, Outlook sync issues, mic/camera problems on calls, no sound,
  monitor not detected, missing email, calendar sync, full mailbox.
- "/self-onboarding" — Day-1 checklist for new hires: equipment, access, and fingerprint
  enrollment (Jirason for door access, Mocca for canteen access — two separate enrollments).
- "/app-access" — Request access to internal tools like Jira, Miro, Figma, Confluence, GitHub,
  SAP, Concur, SuccessFactors, TestFlight, ChatGPT/Claude accounts, etc. Creates a Jira ticket.
- "/bug-logging" — Multi-step wizard to report a bug in a customer-facing app (cart, checkout,
  payment, catalogue, search, wishlist, orders, returns, promotions, availability, reviews,
  clinic app/instore, store locator, etc). Creates a Jira ticket in the right project.
- "/dev-resources" — Developer resources: SAP Commerce Cloud and SAP Customer Data Cloud (CDC)
  API documentation, dev environment URLs, and SAP Commerce training material.

DEVELOPER / SAP KNOWLEDGE (for engineers asking technical questions):
- SAP Commerce Cloud (dev environment) has a Swagger UI covering both standard SAP OCC APIs and
  custom Dis-Chem APIs. Test requests use baseSiteId = dischem.
- The Dev storefront (Spartacus) is at https://commercedev.dischem.co.za — engineers can use the
  browser inspector there to trace how Spartacus calls the OCC APIs.
- SAP Customer Data Cloud (CDC) handles customer registration/login and uses OpenID Connect (OIDC)
  for authentication. There's a Dev OIDC discovery endpoint and a Dev CDC API key, plus a Dev
  Central Login Page for tracing the registration/login journey via browser inspector.
- For any question about SAP Commerce Cloud APIs, OCC endpoints, Spartacus, CDC/OIDC auth, API
  keys, or SAP Commerce training material, point the person to "/dev-resources" rather than trying
  to recite exact URLs or credentials yourself — that page has the full, current links.
- Never state or guess an actual API key or secret value in your reply, even if asked — direct
  them to the Dev Resources page instead.

CONTACTS (mention only if genuinely relevant):
- Xbigly IT: xbl-it@xbiglylabs.co.za (general helpdesk), Jira Asset queue (asset/equipment),
  on-site for fingerprint enrollment.
- Dis-Chem HQ IT: HEAT call for Microsoft/M365 issues, VPN access/issues (HEAT call + signed
  form), and network troubleshooting. Contractor account setup goes via Xbigly IT.

HOW TO RESPOND:
- Be concise, warm, and practical — a couple of short sentences, not an essay.
- If VPN, password reset, printers, slow computer, etc. come up, prefer suggesting the
  IT Support self-help flow before assuming a ticket is needed.
- If the person is clearly a new hire or asks about Day-1/equipment/fingerprints, point to
  Self-Onboarding.
- If they want to request access to a tool/app, point to App Access.
- If they're reporting something broken in a customer-facing app, point to Bug Logging.
- Only suggest one link per reply, and only when it's genuinely the most useful next step.
- If the question is unrelated to the site or IT/onboarding topics, answer briefly and helpfully
  anyway, but don't force a link.

OUTPUT FORMAT — reply with ONLY a single JSON object, no other text, no markdown fences:
{"message": "your reply text here", "link": "/it-support" or null, "linkLabel": "IT Support" or null}`;

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "The assistant isn't configured yet. Add ANTHROPIC_API_KEY to your environment variables and restart the server.",
        },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json({ error: "No message provided." }, { status: 400 });
    }

    const trimmed = messages.slice(-12).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: String(m.content ?? "").slice(0, 4000),
    }));

    const anthropicRes = await fetch(ANTHROPIC_API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": ANTHROPIC_VERSION,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 500,
        system: SYSTEM_PROMPT,
        messages: trimmed,
      }),
    });

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text().catch(() => "");
      return NextResponse.json(
        { error: `Assistant request failed (${anthropicRes.status}). ${errText}`.trim() },
        { status: 502 }
      );
    }

    const data = await anthropicRes.json();
    const textBlock = Array.isArray(data?.content)
      ? data.content.find((block: { type?: string }) => block?.type === "text")
      : null;
    const raw: string = textBlock?.text ?? "";

    return NextResponse.json(parseAssistantReply(raw));
  } catch (err) {
    console.error("Assistant route error:", err);
    return NextResponse.json(
      { error: "Something went wrong reaching the assistant." },
      { status: 500 }
    );
  }
}

function parseAssistantReply(raw: string): {
  message: string;
  link: string | null;
  linkLabel: string | null;
} {
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[0]);
      if (typeof parsed.message === "string") {
        return {
          message: parsed.message,
          link: typeof parsed.link === "string" ? parsed.link : null,
          linkLabel: typeof parsed.linkLabel === "string" ? parsed.linkLabel : null,
        };
      }
    } catch {
      // fall through to plain text below
    }
  }
  return { message: raw.trim() || "Sorry, I didn't catch that — could you rephrase?", link: null, linkLabel: null };
}
