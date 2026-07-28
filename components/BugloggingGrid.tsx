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
  ScanLine,
  MonitorSmartphone,
  Server,
  Monitor,
  Plug,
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

type PlatformOverride = { projectId: string; issueTypeId: string };

type Feature = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  jiraProjectId: string | null;
  jiraIssueTypeId: string | null;
  jiraAssigneeId?: string;
  jiraLabels?: string[];
  jiraEffortId?: string;
  problemTypes?: string[];
  platformProjectMap?: { app?: PlatformOverride; web?: PlatformOverride };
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

const JIRA_DOMAIN = "https://dischem-it.atlassian.net";
const IT_REQUESTS_PROJECT = "11609";
const IT_REQUESTS_ISSUETYPE = "11188";
const CATEGORY_SOFTWARE = "11470";
const FLAGGED_IMPEDIMENT = "10019";

const CORE: PlatformOverride = { projectId: "11278", issueTypeId: "10007" };
const SPARTACUS_WEB: PlatformOverride = { projectId: "11276", issueTypeId: "10007" };
const SHOPPER: PlatformOverride = { projectId: "11279", issueTypeId: "10007" };
const FULFILMENT: PlatformOverride = { projectId: "11705", issueTypeId: "10007" };
const HEALTH_BOARD: PlatformOverride = { projectId: "11738", issueTypeId: "10007" };
const SAP_DIGITAL: PlatformOverride = { projectId: "14063", issueTypeId: "10007" };
const BI_BOARD: PlatformOverride = { projectId: "14464", issueTypeId: "10007" };
const NEXT_GEN_FULFILMENT: PlatformOverride = { projectId: "11342", issueTypeId: "11731" };
const CUSTOMER_ENGAGEMENT_DATA: PlatformOverride = { projectId: "12670", issueTypeId: "10007" };
const CUSTOMER_ANALYTICS: PlatformOverride = { projectId: "14331", issueTypeId: "10007" };
const SECURITY_BOARD: PlatformOverride = { projectId: "12035", issueTypeId: "10007" };
const GROUP_REPORTING: PlatformOverride = { projectId: "13996", issueTypeId: "10007" };
const BRAZE_PROJECT: PlatformOverride = { projectId: "10086", issueTypeId: "10215" };

const SEVERITY_PRIORITY: Record<string, string> = {
  Critical: "10033",
  High: "2",
  Medium: "3",
  Low: "4",
};
const DEFAULT_PRIORITY = "3";

function todayAsJiraDate(): string {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

const PROBLEM_TYPES = {
  cart: [
    "Can't add an item",
    "Can't remove an item",
    "Quantity won't update",
    "Cart total is incorrect",
    "Cart is empty or missing items",
    "Item availability is incorrect",
    "Promo code isn't applied",
    "Other cart issue",
  ],
  checkout: [
    "Can't start checkout",
    "Can't continue to the next step",
    "Delivery option is missing",
    "Address isn't accepted",
    "Order total is incorrect",
    "Checkout is stuck or loading",
    "Order can't be submitted",
    "Other checkout issue",
  ],
  payment: [
    "Payment was declined",
    "Payment is stuck or loading",
    "Charged the wrong amount",
    "Charged more than once",
    "Payment succeeded but order failed",
    "Refund is missing",
    "Payment method is unavailable",
    "Other payment issue",
  ],
  catalogue: [
    "Product is missing",
    "Product information is incorrect",
    "Price is incorrect",
    "Product image is missing or incorrect",
    "Category is incorrect",
    "Filters or sorting don't work",
    "Catalogue won't load",
    "Other catalogue issue",
  ],
  search: [
    "No results returned",
    "Results are incorrect",
    "Search is slow",
    "Filters don't work",
    "Sorting doesn't work",
    "Suggested search is incorrect",
    "Search page won't load",
    "Other search issue",
  ],
  wishlist: [
    "Can't add an item",
    "Can't remove an item",
    "Wishlist is empty or missing items",
    "Wishlist isn't syncing",
    "Item details are incorrect",
    "Wishlist won't load",
    "Other wishlist issue",
  ],
  orders: [
    "Order is missing",
    "Order status is incorrect",
    "Order details are incorrect",
    "Order confirmation is missing",
    "Can't cancel an order",
    "Can't reorder",
    "Order history won't load",
    "Other order issue",
  ],
  returns: [
    "Can't start a return",
    "Item isn't eligible for return",
    "Return status is incorrect",
    "Return label is missing",
    "Refund is missing or incorrect",
    "Return can't be submitted",
    "Other returns issue",
  ],
  promotions: [
    "Promotion isn't displayed",
    "Promotion details are incorrect",
    "Discount isn't applied",
    "Promotion has expired incorrectly",
    "Eligibility is incorrect",
    "Promo code doesn't work",
    "Other promotion issue",
  ],
  availability: [
    "Item shows the wrong availability",
    "Item shows in stock but can't be ordered",
    "Store availability is incorrect",
    "Availability isn't updating",
    "No availability is displayed",
    "Other availability issue",
  ],
  reviews: [
    "Reviews won't load",
    "Can't submit a review",
    "Rating is incorrect",
    "Review is missing",
    "Duplicate review",
    "Inappropriate review content",
    "Other reviews issue",
  ],
  pharmacy: [
    "Pharmacy page won't load",
    "Medicine information is incorrect",
    "Can't find a medicine",
    "Prescription medicine issue",
    "Pharmacy service is unavailable",
    "Other pharmacy issue",
  ],
  script: [
    "Can't upload a script",
    "File type isn't accepted",
    "Upload is stuck or failed",
    "Uploaded script is missing",
    "Script details are incorrect",
    "Can't replace or remove a script",
    "Other script issue",
  ],
  booking: [
    "No appointments available",
    "Available times are incorrect",
    "Can't create a booking",
    "Can't change or cancel a booking",
    "Booking confirmation is missing",
    "Booking details are incorrect",
    "Other booking issue",
  ],
  healthProfile: [
    "Health profile won't load",
    "Health information is missing",
    "Health information is incorrect",
    "Can't add or update information",
    "Information isn't syncing",
    "Privacy or access issue",
    "Other health profile issue",
  ],
  rewards: [
    "Balance or points are incorrect",
    "Points are missing",
    "Points weren't earned",
    "Points didn't redeem",
    "Transaction is missing",
    "Rewards information won't load",
    "Other rewards issue",
  ],
  membership: [
    "Membership isn't recognised",
    "Membership status is incorrect",
    "Can't join or activate",
    "Membership details are incorrect",
    "Account isn't linked",
    "Other membership issue",
  ],
  digitalCard: [
    "Digital card won't load",
    "Barcode won't scan",
    "Card details are incorrect",
    "Card is missing",
    "Can't link the card",
    "Other digital card issue",
  ],
  vouchers: [
    "Voucher is missing",
    "Voucher details are incorrect",
    "Voucher won't apply",
    "Voucher shows as used",
    "Voucher has expired incorrectly",
    "Other voucher issue",
  ],
  delivery: [
    "Delivery status is incorrect",
    "Tracking isn't updating",
    "Delivery is late",
    "Delivery was missed",
    "Delivery details are incorrect",
    "Courier update is missing",
    "Other delivery issue",
  ],
  address: [
    "Can't add an address",
    "Can't edit or remove an address",
    "Address isn't recognised",
    "Map pin is incorrect",
    "Saved address is missing",
    "Other address issue",
  ],
  deliverySlots: [
    "No delivery slots available",
    "Available slots are incorrect",
    "Selected slot won't save",
    "Slot changed unexpectedly",
    "Delivery date is incorrect",
    "Other delivery-slot issue",
  ],
  fulfilment: [
    "Order isn't ready",
    "Item is missing",
    "Wrong item was supplied",
    "Collection status is incorrect",
    "Can't confirm collection",
    "Fulfilment update is missing",
    "Other fulfilment issue",
  ],
  storeLocator: [
    "Store isn't listed",
    "Store details are incorrect",
    "Location isn't detected",
    "Map won't load",
    "Directions are incorrect",
    "Search or filters don't work",
    "Other store-locator issue",
  ],
  login: [
    "Can't sign in",
    "Incorrect error message",
    "Account is locked",
    "Session ends unexpectedly",
    "Social login doesn't work",
    "Login page won't load",
    "Other login issue",
  ],
  signUp: [
    "Can't create an account",
    "Email or mobile number isn't accepted",
    "Account already exists incorrectly",
    "Verification wasn't received",
    "Sign-up is stuck or failed",
    "Other sign-up issue",
  ],
  password: [
    "Reset message wasn't received",
    "Reset link doesn't work",
    "Reset link has expired",
    "New password isn't accepted",
    "Password wasn't changed",
    "Other password-reset issue",
  ],
  otp: [
    "OTP wasn't received",
    "OTP is rejected",
    "OTP expired too quickly",
    "Can't request another OTP",
    "Wrong contact details shown",
    "Other OTP issue",
  ],
  profile: [
    "Profile won't load",
    "Profile information is incorrect",
    "Can't update profile",
    "Changes aren't saved",
    "Profile information is missing",
    "Other profile issue",
  ],
  notifications: [
    "Notification wasn't received",
    "Duplicate notifications",
    "Notification content is incorrect",
    "Notification opens the wrong page",
    "Can't change notification settings",
    "Other notification issue",
  ],
  settings: [
    "Settings won't load",
    "Can't change a setting",
    "Changes aren't saved",
    "Setting resets unexpectedly",
    "Option is missing",
    "Other settings issue",
  ],
  verification: [
    "Can't verify the account",
    "Verification message wasn't received",
    "Verification link doesn't work",
    "Verification status is incorrect",
    "Documents can't be submitted",
    "Other verification issue",
  ],
  kiosk: [
    "Kiosk won't start",
    "Screen is frozen",
    "Touch input doesn't work",
    "Feature is unavailable",
    "Session ended unexpectedly",
    "Information displayed is incorrect",
    "Other kiosk issue",
  ],
  priceChecker: [
    "Barcode won't scan",
    "Product isn't found",
    "Price is incorrect",
    "Product details are incorrect",
    "Scanner isn't responding",
    "Other price-checker issue",
  ],
  pos: [
    "POS won't start",
    "Transaction failed",
    "Price or total is incorrect",
    "Payment terminal issue",
    "Receipt issue",
    "POS is slow or frozen",
    "Other POS issue",
  ],
  scanner: [
    "Barcode won't scan",
    "Wrong product is returned",
    "Scanner isn't responding",
    "Camera permission issue",
    "Scan is slow",
    "Other scanner issue",
  ],
  screens: [
    "Screen is blank or offline",
    "Content is missing",
    "Content is incorrect",
    "Content isn't updating",
    "Display layout is incorrect",
    "Other digital-screen issue",
  ],
  performance: [
    "Page or screen is slow",
    "App is slow to start",
    "Request times out",
    "High memory or CPU usage",
    "Performance degrades over time",
    "Other performance issue",
  ],
  frontend: [
    "Page or component won't load",
    "Button or link doesn't work",
    "Layout is broken",
    "Content is displayed incorrectly",
    "Responsive or mobile layout issue",
    "Browser-specific issue",
    "Accessibility issue",
    "Other UI / frontend issue",
  ],
  backend: [
    "Request failed",
    "Incorrect response or data",
    "Data wasn't saved",
    "Background job failed",
    "Service is unavailable",
    "Unexpected server error",
    "Other backend issue",
  ],
  api: [
    "Endpoint is unavailable",
    "Authentication or permission failed",
    "Incorrect response",
    "Missing or invalid data",
    "Request timed out",
    "Rate-limit issue",
    "Other API issue",
  ],
  security: [
    "Unauthorised access",
    "Incorrect permissions",
    "Sensitive information is exposed",
    "Suspicious activity",
    "Authentication vulnerability",
    "Security control isn't working",
    "Other security issue",
  ],
  analytics: [
    "Data is missing",
    "Data is incorrect",
    "Data is duplicated",
    "Data is delayed",
    "Tracking event isn't recorded",
    "Metric calculation is incorrect",
    "Other analytics issue",
  ],
  crash: [
    "App crashes on start",
    "App crashes during an action",
    "Page becomes unresponsive",
    "Repeated crash",
    "Crash after an update",
    "Other crash issue",
  ],
  infrastructure: [
    "Service is unavailable",
    "Environment is down",
    "Deployment failed",
    "Network or connectivity issue",
    "Capacity or storage issue",
    "Configuration issue",
    "Other infrastructure issue",
  ],
  reporting: [
    "Report won't load",
    "Report data is missing",
    "Report data is incorrect",
    "Filters don't work",
    "Date range is incorrect",
    "Export failed",
    "Other reporting issue",
  ],
  integration: [
    "Connection failed",
    "Data isn't syncing",
    "Data is incorrect",
    "Duplicate data",
    "Authentication failed",
    "Message or event wasn't received",
    "Integration is unavailable",
    "Other integration issue",
  ],
} as const;

type ProblemGroup = keyof typeof PROBLEM_TYPES;

const FEATURE_PROBLEM_GROUP: Record<string, ProblemGroup> = {
  cart: "cart",
  checkout: "checkout",
  payment: "payment",
  "product-catalogue": "catalogue",
  "product-details": "catalogue",
  "commerce-search": "search",
  wishlist: "wishlist",
  orders: "orders",
  returns: "returns",
  "commerce-promotions": "promotions",
  "stock-availability": "availability",
  reviews: "reviews",
  pharmacy: "pharmacy",
  "script-upload": "script",
  "clinic-booking": "booking",
  "health-profile": "healthProfile",
  "medicine-availability": "availability",
  "rewards-balance": "rewards",
  points: "rewards",
  membership: "membership",
  "digital-card": "digitalCard",
  "br-promotions": "promotions",
  vouchers: "vouchers",
  "rewards-history": "rewards",
  address: "address",
  "delivery-tracking": "delivery",
  "delivery-slots": "deliverySlots",
  "click-collect": "fulfilment",
  fulfilment: "fulfilment",
  "store-locator": "storeLocator",
  "courier-updates": "delivery",
  login: "login",
  "sign-up": "signUp",
  "password-reset": "password",
  "otp-verification": "otp",
  profile: "profile",
  "customer-notifications": "notifications",
  "customer-settings": "settings",
  "account-verification": "verification",
  "future-kiosk": "kiosk",
  "price-checker": "priceChecker",
  pos: "pos",
  "clinic-kiosk": "kiosk",
  "barcode-scanner": "scanner",
  "digital-screens": "screens",
  performance: "performance",
  "ui-frontend": "frontend",
  backend: "backend",
  api: "api",
  security: "security",
  "technical-analytics": "analytics",
  crash: "crash",
  infrastructure: "infrastructure",
  dashboards: "reporting",
  reports: "reporting",
  exports: "reporting",
  metrics: "analytics",
  "business-intelligence": "analytics",
  sap: "integration",
  braze: "integration",
  crm: "integration",
  firebase: "integration",
  "google-maps": "integration",
  "push-notifications": "integration",
  "payment-gateway": "integration",
  "loyalty-api": "integration",
  general: "backend",
};

function getCommonProblemTypes(featureName: string): string[] {
  return [
    `${featureName} won't load`,
    `${featureName} is slow`,
    `${featureName} freezes or crashes`,
    `Unexpected ${featureName} error`,
    `${featureName} information is missing`,
    `${featureName} information is incorrect`,
    `Duplicate ${featureName} information`,
    `${featureName} button or link doesn't work`,
    `Can't save ${featureName} changes`,
    `Can't submit or continue`,
    `${featureName} isn't syncing`,
    `${featureName} access or permission issue`,
    `${featureName} layout or visual issue`,
    `${featureName} issue happens intermittently`,
    `${featureName} stopped working after an update`,
    `${featureName} shows outdated information`,
    `${featureName} doesn't respond to input`,
    `${featureName} works on one device but not another`,
    `${featureName} works on one platform but not another`,
    `${featureName} returns to the previous screen unexpectedly`,
  ];
}

function getProblemTypes(feature: Feature): string[] {
  const specificProblems =
    feature.problemTypes ??
    PROBLEM_TYPES[FEATURE_PROBLEM_GROUP[feature.id] ?? "backend"];

  const filteredProblems = [
    ...specificProblems,
    ...getCommonProblemTypes(feature.name),
  ].filter((problem) => !/^Other(?:\s|$)/i.test(problem));

  return [...new Set(filteredProblems)].slice(0, 20);
}

const PLATFORMS = [
  "Android",
  "iPhone",
  "Website",
  "Admin Portal",
  "API",
  "Back Office",
  "In Store Kiosk",
];

const SEVERITIES = ["Critical", "High", "Medium", "Low"];
const PM_MARIANNE_VAN_LILL = "712020:ff4d4ae0-f261-4c34-8b56-08bfbff2fcee";

const BUSINESS_AREAS: BusinessArea[] = [
  {
    id: "commerce",
    name: "Commerce",
    icon: ShoppingCart,
    description: "Shopping experience",
    features: [
      { id: "cart", name: "Cart", icon: ShoppingCart, description: "", jiraProjectId: FULFILMENT.projectId, jiraIssueTypeId: FULFILMENT.issueTypeId },
      { id: "checkout", name: "Checkout", icon: CreditCard, description: "", jiraProjectId: FULFILMENT.projectId, jiraIssueTypeId: FULFILMENT.issueTypeId },
      { id: "payment", name: "Payment", icon: Wallet, description: "", jiraProjectId: FULFILMENT.projectId, jiraIssueTypeId: FULFILMENT.issueTypeId },
      { id: "product-catalogue", name: "Product Catalogue", icon: Package, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "product-details", name: "Product Details", icon: FileText, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      {
        id: "commerce-search",
        name: "Search",
        icon: Search,
        description: "",
        jiraProjectId: CORE.projectId,
        jiraIssueTypeId: CORE.issueTypeId,
        platformProjectMap: { app: CORE, web: SPARTACUS_WEB },
      },
      { id: "wishlist", name: "Wishlist", icon: Heart, description: "", jiraProjectId: SPARTACUS_WEB.projectId, jiraIssueTypeId: SPARTACUS_WEB.issueTypeId },
      { id: "orders", name: "Orders", icon: ClipboardList, description: "", jiraProjectId: FULFILMENT.projectId, jiraIssueTypeId: FULFILMENT.issueTypeId },
      { id: "returns", name: "Returns", icon: Undo2, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      {
        id: "commerce-promotions",
        name: "Promotions",
        icon: BadgePercent,
        description: "",
        jiraProjectId: SHOPPER.projectId,
        jiraIssueTypeId: SHOPPER.issueTypeId,
        platformProjectMap: { app: SHOPPER, web: SPARTACUS_WEB },
      },
      { id: "stock-availability", name: "Stock Availability", icon: PackageSearch, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "reviews", name: "Reviews", icon: Star, description: "", jiraProjectId: CUSTOMER_ANALYTICS.projectId, jiraIssueTypeId: CUSTOMER_ANALYTICS.issueTypeId },
    ],
  },
  {
    id: "health",
    name: "Health",
    icon: Stethoscope,
    description: "Health services",
    features: [
      { id: "pharmacy", name: "Pharmacy", icon: Pill, description: "", jiraProjectId: HEALTH_BOARD.projectId, jiraIssueTypeId: HEALTH_BOARD.issueTypeId, jiraAssigneeId: PM_MARIANNE_VAN_LILL, platformProjectMap: { app: HEALTH_BOARD, web: SPARTACUS_WEB } },
      { id: "script-upload", name: "Script Upload", icon: FileUp, description: "", jiraProjectId: HEALTH_BOARD.projectId, jiraIssueTypeId: HEALTH_BOARD.issueTypeId, jiraAssigneeId: PM_MARIANNE_VAN_LILL, platformProjectMap: { app: HEALTH_BOARD, web: SPARTACUS_WEB } },
      { id: "clinic-booking", name: "Clinic Booking", icon: CalendarCheck, description: "", jiraProjectId: HEALTH_BOARD.projectId, jiraIssueTypeId: HEALTH_BOARD.issueTypeId, jiraAssigneeId: PM_MARIANNE_VAN_LILL, platformProjectMap: { app: HEALTH_BOARD, web: SPARTACUS_WEB } },
      { id: "health-profile", name: "Health Profile", icon: HeartPulse, description: "", jiraProjectId: HEALTH_BOARD.projectId, jiraIssueTypeId: HEALTH_BOARD.issueTypeId, jiraAssigneeId: PM_MARIANNE_VAN_LILL, platformProjectMap: { app: HEALTH_BOARD, web: SPARTACUS_WEB } },
      { id: "medicine-availability", name: "Medicine Availability", icon: PackageSearch, description: "", jiraProjectId: HEALTH_BOARD.projectId, jiraIssueTypeId: HEALTH_BOARD.issueTypeId, jiraAssigneeId: PM_MARIANNE_VAN_LILL, platformProjectMap: { app: HEALTH_BOARD, web: SPARTACUS_WEB } },
    ],
  },
  {
    id: "better-rewards",
    name: "Better Rewards",
    icon: Gift,
    description: "Loyalty programme",
    features: [
      { id: "rewards-balance", name: "Rewards Balance", icon: Wallet, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "points", name: "Points", icon: Star, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "membership", name: "Membership", icon: CreditCard, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "digital-card", name: "Digital Card", icon: CreditCard, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "br-promotions", name: "Promotions", icon: BadgePercent, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "vouchers", name: "Vouchers", icon: Ticket, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "rewards-history", name: "Rewards History", icon: History, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
    ],
  },
  {
    id: "delivery",
    name: "Delivery",
    icon: Truck,
    description: "Deliveries & fulfilment",
    features: [
      { id: "address", name: "Address", icon: MapPin, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "delivery-tracking", name: "Delivery Tracking", icon: Truck, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "delivery-slots", name: "Delivery Slots", icon: Truck, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "click-collect", name: "Click & Collect", icon: PackageCheck, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "fulfilment", name: "Fulfilment", icon: PackageCheck, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "store-locator", name: "Store Locator", icon: Navigation, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
      { id: "courier-updates", name: "Courier Updates", icon: Truck, description: "", jiraProjectId: NEXT_GEN_FULFILMENT.projectId, jiraIssueTypeId: NEXT_GEN_FULFILMENT.issueTypeId },
    ],
  },
  {
    id: "customer",
    name: "Customer",
    icon: User,
    description: "Accounts & authentication",
    features: [
      { id: "login", name: "Login", icon: LogIn, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "sign-up", name: "Sign Up", icon: UserPlus, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "password-reset", name: "Password Reset", icon: KeyRound, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "otp-verification", name: "OTP Verification", icon: ShieldCheck, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "profile", name: "Profile", icon: User, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "customer-notifications", name: "Notifications", icon: Bell, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "customer-settings", name: "Settings", icon: Settings, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
      { id: "account-verification", name: "Account Verification", icon: BadgeCheck, description: "", jiraProjectId: CUSTOMER_ENGAGEMENT_DATA.projectId, jiraIssueTypeId: CUSTOMER_ENGAGEMENT_DATA.issueTypeId },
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
      { id: "performance", name: "Performance", icon: Activity, description: "", jiraProjectId: SAP_DIGITAL.projectId, jiraIssueTypeId: SAP_DIGITAL.issueTypeId },
      {
        id: "ui-frontend",
        name: "UI / Frontend",
        icon: Monitor,
        description: "",
        jiraProjectId: IT_REQUESTS_PROJECT,
        jiraIssueTypeId: IT_REQUESTS_ISSUETYPE,
        platformProjectMap: { app: CORE, web: SPARTACUS_WEB },
      },
      { id: "backend", name: "Backend", icon: Server, description: "", jiraProjectId: SAP_DIGITAL.projectId, jiraIssueTypeId: SAP_DIGITAL.issueTypeId },
      { id: "api", name: "API", icon: Plug, description: "", jiraProjectId: IT_REQUESTS_PROJECT, jiraIssueTypeId: IT_REQUESTS_ISSUETYPE },
      { id: "security", name: "Security", icon: Shield, description: "", jiraProjectId: SECURITY_BOARD.projectId, jiraIssueTypeId: SECURITY_BOARD.issueTypeId },
      { id: "technical-analytics", name: "Analytics", icon: BarChart3, description: "", jiraProjectId: BI_BOARD.projectId, jiraIssueTypeId: BI_BOARD.issueTypeId },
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
      { id: "dashboards", name: "Dashboards", icon: LayoutDashboard, description: "", jiraProjectId: GROUP_REPORTING.projectId, jiraIssueTypeId: GROUP_REPORTING.issueTypeId },
      { id: "reports", name: "Reports", icon: FileText, description: "", jiraProjectId: GROUP_REPORTING.projectId, jiraIssueTypeId: GROUP_REPORTING.issueTypeId },
      { id: "exports", name: "Exports", icon: Download, description: "", jiraProjectId: GROUP_REPORTING.projectId, jiraIssueTypeId: GROUP_REPORTING.issueTypeId },
      { id: "metrics", name: "Metrics", icon: Activity, description: "", jiraProjectId: GROUP_REPORTING.projectId, jiraIssueTypeId: GROUP_REPORTING.issueTypeId },
      { id: "business-intelligence", name: "Business Intelligence", icon: PieChart, description: "", jiraProjectId: GROUP_REPORTING.projectId, jiraIssueTypeId: GROUP_REPORTING.issueTypeId },
    ],
  },
  {
    id: "integrations",
    name: "Integrations",
    icon: Workflow,
    description: "External systems",
    features: [
      { id: "sap", name: "SAP", icon: Server, description: "", jiraProjectId: SAP_DIGITAL.projectId, jiraIssueTypeId: SAP_DIGITAL.issueTypeId },
      { id: "braze", name: "Braze", icon: MessageSquare, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
      { id: "crm", name: "CRM", icon: Users, description: "", jiraProjectId: BRAZE_PROJECT.projectId, jiraIssueTypeId: BRAZE_PROJECT.issueTypeId },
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
  let effectiveProjectId = feature.jiraProjectId;
  let effectiveIssueTypeId = feature.jiraIssueTypeId;

  // Website issues always belong to the Spartacus Web project, regardless
  // of the selected business area or feature.
  if (answers.platform === "Website") {
    effectiveProjectId = SPARTACUS_WEB.projectId;
    effectiveIssueTypeId = SPARTACUS_WEB.issueTypeId;
  } else if (feature.platformProjectMap && answers.platform) {
    const group =
      answers.platform === "Android" || answers.platform === "iPhone"
        ? "app"
        : null;
    const override = group ? feature.platformProjectMap[group] : undefined;
    if (override) {
      effectiveProjectId = override.projectId;
      effectiveIssueTypeId = override.issueTypeId;
    }
  }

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
    pid: effectiveProjectId as string,
    issuetype: effectiveIssueTypeId as string,
    summary: answers.summary || `Bug report: ${feature.name}`,
    description: descriptionParts.join("\n"),
    priority: answers.severity
      ? SEVERITY_PRIORITY[answers.severity] ?? DEFAULT_PRIORITY
      : DEFAULT_PRIORITY,
  });

  params.set("customfield_10015", todayAsJiraDate());
  params.set("customfield_10021", FLAGGED_IMPEDIMENT);
  if (effectiveProjectId === IT_REQUESTS_PROJECT) {
    params.set("customfield_11501", CATEGORY_SOFTWARE);
  }
  if (feature.jiraAssigneeId) params.set("assignee", feature.jiraAssigneeId);
  feature.jiraLabels?.forEach((label) => params.append("labels", label));
  if (effectiveProjectId === SHOPPER.projectId && feature.jiraEffortId) {
    params.set("customfield_11768", feature.jiraEffortId);
  }

  return `${JIRA_DOMAIN}/secure/CreateIssueDetails!init.jspa?${params.toString()}`;
}

function handleLogBug(area: BusinessArea, feature: Feature, answers: WizardAnswers) {
  if (!feature.jiraProjectId || !feature.jiraIssueTypeId) {
    alert(`The Jira link for "${feature.name}" isn't set up yet.`);
    return;
  }
  window.open(buildJiraUrl(area, feature, answers), "_blank");
}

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
  const [customProblem, setCustomProblem] = useState("");
  const step = STEP_ORDER[stepIndex];

  function goTo(index: number) {
    setStepIndex(Math.max(0, Math.min(STEP_ORDER.length - 1, index)));
  }

  function reset() {
    setStepIndex(0);
    setSelectedArea(null);
    setSelectedFeature(null);
    setAnswers(EMPTY_ANSWERS);
    setCustomProblem("");
  }

  function pickArea(area: BusinessArea) {
    setSelectedArea(area);
    setAnswers(EMPTY_ANSWERS);
    setCustomProblem("");

    if (area.id === "other") {
      setSelectedFeature(area.features[0]);
      goTo(STEP_ORDER.indexOf("platform"));
      return;
    }

    setSelectedFeature(null);
    goTo(STEP_ORDER.indexOf("feature"));
  }

  function pickFeature(feature: Feature) {
    setSelectedFeature(feature);
    setAnswers(EMPTY_ANSWERS);
    setCustomProblem("");
    goTo(stepIndex + 1);
  }

  function pickProblem(problem: string) {
    const trimmedProblem = problem.trim();
    if (!trimmedProblem) return;

    setAnswers((a) => ({
      ...a,
      problem: trimmedProblem,
      platform: null,
      severity: null,
    }));
    goTo(stepIndex + 1);
  }

  function goBack() {
    if (selectedArea?.id === "other" && step === "platform") {
      reset();
      return;
    }
    goTo(stepIndex - 1);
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
        Work through a few quick questions and we&apos;ll route this to the right
        Jira project with everything pre-filled.
      </p>

      <ProgressBar
        currentIndex={stepIndex}
        selectedArea={selectedArea}
        selectedFeature={selectedFeature}
        answers={answers}
      />

      <div style={styles.stepBody} key={step}>
        {step === "area" && (
          <CardGrid>
            {BUSINESS_AREAS.map((area) => (
              <IconCard key={area.id} icon={area.icon} title={area.name} subtitle={area.description} onClick={() => pickArea(area)} />
            ))}
          </CardGrid>
        )}

        {step === "feature" && selectedArea && (
          <CardGrid>
            {selectedArea.features.map((feature) => (
              <IconCard key={feature.id} icon={feature.icon} title={feature.name} onClick={() => pickFeature(feature)} />
            ))}
          </CardGrid>
        )}

        {step === "problem" && selectedFeature && (
          <>
            <ChoiceList
              options={getProblemTypes(selectedFeature)}
              onPick={(problem) => {
                setCustomProblem("");
                pickProblem(problem);
              }}
            />
            <CustomProblemBox
              value={customProblem}
              onChange={setCustomProblem}
              onSubmit={() => pickProblem(customProblem)}
            />
          </>
        )}

        {step === "platform" && (
          <>
            <SkipNote onSkip={() => goTo(stepIndex + 1)} />
            <ChoiceList
              options={PLATFORMS}
              onPick={(platform) => {
                setAnswers((a) => ({ ...a, platform, severity: null }));
                goTo(stepIndex + 1);
              }}
            />
          </>
        )}

        {step === "severity" && (
          <>
            <SkipNote onSkip={() => goTo(stepIndex + 1)} />
            <ChoiceList
              options={SEVERITIES}
              onPick={(severity) => {
                setAnswers((a) => ({ ...a, severity }));
                goTo(stepIndex + 1);
              }}
            />
          </>
        )}

        {step === "description" && (
          <div style={styles.form}>
            <Field label="Summary *" value={answers.summary} onChange={(summary) => setAnswers((a) => ({ ...a, summary }))} placeholder="One line describing the issue" />
            <Field label="Description" textarea value={answers.description} onChange={(description) => setAnswers((a) => ({ ...a, description }))} />
            <Field label="Expected Behaviour" textarea value={answers.expected} onChange={(expected) => setAnswers((a) => ({ ...a, expected }))} />
            <Field label="Actual Behaviour" textarea value={answers.actual} onChange={(actual) => setAnswers((a) => ({ ...a, actual }))} />
            <Field label="Steps To Reproduce" textarea value={answers.steps} onChange={(steps) => setAnswers((a) => ({ ...a, steps }))} />
            <Field label="Additional Notes" textarea value={answers.notes} onChange={(notes) => setAnswers((a) => ({ ...a, notes }))} />
            <div style={styles.navRow}>
              <BackButton onClick={goBack} />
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
            {answers.description && <ReviewRow label="Description" value={answers.description} />}
            <div style={styles.navRow}>
              <BackButton onClick={goBack} />
              <button style={styles.nextButton} onClick={handleCreateTicket}>Create Jira Ticket</button>
            </div>
          </div>
        )}

        {step !== "description" && step !== "review" && stepIndex > 0 && (
          <div style={styles.navRow}><BackButton onClick={goBack} /></div>
        )}
      </div>

      <style>{`
        .icon-card { transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease; }
        .icon-card:hover { transform: translateY(-3px); box-shadow: 0 10px 24px rgba(22, 60, 54, 0.10); border-color: #C9D6D1; }
        .choice-btn:hover { background: #FFFFFF; border-color: #C9D6D1; }
      `}</style>
    </main>
  );
}

function ProgressBar({
  currentIndex,
  selectedArea,
  selectedFeature,
  answers,
}: {
  currentIndex: number;
  selectedArea: BusinessArea | null;
  selectedFeature: Feature | null;
  answers: WizardAnswers;
}) {
  const selectedLabels: Partial<Record<WizardStep, string | undefined>> = {
    area: selectedArea?.name,
    feature: selectedFeature?.name,
    problem: answers.problem ?? "Skipped",
    platform: answers.platform ?? "Skipped",
    severity: answers.severity ?? "Skipped",
    description: answers.summary.trim() || undefined,
  };

  return (
    <div style={styles.progressWrap}>
      {STEP_ORDER.map((s, i) => {
        const isCompleted = i < currentIndex;
        const selectedValue = isCompleted ? selectedLabels[s] : undefined;
        const label = selectedValue
          ? `${STEP_LABELS[s]}: ${selectedValue}`
          : STEP_LABELS[s];

        return (
          <div key={s} style={styles.progressItem}>
            <div style={{ ...styles.progressDot, background: i <= currentIndex ? "#163C36" : "#E1E5EA" }} />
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

function IconCard({ icon: Icon, title, subtitle, onClick }: { icon: LucideIcon; title: string; subtitle?: string; onClick: () => void }) {
  return (
    <button className="icon-card" style={styles.card} onClick={onClick}>
      <div style={styles.iconBackdrop}><Icon size={30} color="#163C36" /></div>
      <h3 style={styles.cardTitle}>{title}</h3>
      {subtitle && <p style={styles.cardSubtitle}>{subtitle}</p>}
    </button>
  );
}

function ChoiceList({ options, onPick }: { options: string[]; onPick: (value: string) => void }) {
  return (
    <div style={styles.choiceGrid}>
      {options.map((option) => (
        <button key={option} className="choice-btn" style={styles.choiceButton} onClick={() => onPick(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}

function CustomProblemBox({
  value,
  onChange,
  onSubmit,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}) {
  const canContinue = value.trim().length > 0;

  return (
    <div style={styles.customProblemBox}>
      <div>
        <div style={styles.customProblemTitle}>Other problem</div>
        <div style={styles.customProblemHint}>
          If your error isn&apos;t listed, describe it below.
        </div>
      </div>
      <div style={styles.customProblemRow}>
        <input
          aria-label="Describe another problem"
          style={styles.customProblemInput}
          value={value}
          placeholder="Type the problem you experienced"
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && canContinue) onSubmit();
          }}
        />
        <button
          style={canContinue ? styles.nextButton : styles.nextButtonDisabled}
          disabled={!canContinue}
          onClick={onSubmit}
        >
          Continue <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function SkipNote({ onSkip }: { onSkip: () => void }) {
  return (
    <div style={styles.skipRow}>
      <span style={styles.skipText}>This step is optional.</span>
      <button style={styles.skipButton} onClick={onSkip}>Skip</button>
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return <button style={styles.backButton} onClick={onClick}><ArrowLeft size={16} /> Back</button>;
}

function Field({ label, value, onChange, placeholder, textarea }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  textarea?: boolean;
}) {
  return (
    <div style={styles.fieldWrap}>
      <label style={styles.fieldLabel}>{label}</label>
      {textarea ? (
        <textarea style={styles.textarea} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input style={styles.input} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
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

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "56px 32px 80px",
    color: "#11241F",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  title: {
    fontSize: 48,
    lineHeight: 1.08,
    fontWeight: 700,
    marginBottom: 18,
    color: "#11241F",
    letterSpacing: "-0.035em",
  },
  desc: {
    color: "#55645F",
    fontSize: 18,
    marginBottom: 32,
    maxWidth: 720,
    lineHeight: 1.55,
  },
  progressWrap: { display: "flex", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 4 },
  progressItem: { display: "flex", alignItems: "center", gap: 8 },
  progressDot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  progressLabel: { fontSize: 12.5, whiteSpace: "nowrap" },
  progressLine: { width: 28, height: 1, background: "#E1E5EA", margin: "0 6px" },
  stepBody: { minHeight: 200 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 },
  card: { background: "#fff", border: "1px solid #E1E5EA", borderRadius: 14, padding: "22px 18px", display: "flex", flexDirection: "column", alignItems: "flex-start", boxShadow: "0 1px 2px rgba(22, 60, 54, 0.04)", cursor: "pointer", textAlign: "left", font: "inherit" },
  iconBackdrop: { width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #EEF5F1 0%, #E3EDE7 100%)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 },
  cardTitle: { fontSize: 14.5, fontWeight: 600, color: "#163C36", marginBottom: 4 },
  cardSubtitle: { fontSize: 12.5, color: "#55645F" },
  choiceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10, marginBottom: 20 },
  choiceButton: { background: "#FFFFFF", border: "1px solid #E1E5EA", borderRadius: 10, padding: "12px 14px", fontSize: 13.5, fontWeight: 500, color: "#163C36", cursor: "pointer", textAlign: "left", transition: "background 0.15s ease, border-color 0.15s ease", fontFamily: "inherit" },
  customProblemBox: { background: "#fff", border: "1px solid #E1E5EA", borderRadius: 10, padding: 16, display: "flex", flexDirection: "column", gap: 12, maxWidth: 560 },
  customProblemTitle: { color: "#163C36", fontSize: 13.5, fontWeight: 600 },
  customProblemHint: { color: "#55645F", fontSize: 12.5, marginTop: 3 },
  customProblemRow: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  customProblemInput: { flex: "1 1 280px", minWidth: 0, border: "1px solid #E1E5EA", borderRadius: 8, padding: "10px 12px", fontSize: 13.5, outline: "none", fontFamily: "inherit" },
  skipRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 16 },
  skipText: { fontSize: 13, color: "#8A9199" },
  skipButton: { background: "none", border: "1px solid #E1E5EA", borderRadius: 999, padding: "5px 14px", fontSize: 12.5, color: "#163C36", cursor: "pointer", fontFamily: "inherit" },
  form: { display: "flex", flexDirection: "column", gap: 16, maxWidth: 560 },
  fieldWrap: { display: "flex", flexDirection: "column", gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: 600, color: "#163C36" },
  input: { border: "1px solid #E1E5EA", borderRadius: 8, padding: "10px 12px", fontSize: 13.5, outline: "none", fontFamily: "inherit" },
  textarea: { border: "1px solid #E1E5EA", borderRadius: 8, padding: "10px 12px", fontSize: 13.5, outline: "none", minHeight: 70, resize: "vertical", fontFamily: "inherit" },
  navRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  backButton: { background: "none", border: "1px solid #E1E5EA", borderRadius: 999, padding: "10px 16px", fontSize: 13.5, fontWeight: 600, color: "#163C36", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" },
  nextButton: { background: "#163C36", color: "#fff", border: "none", borderRadius: 999, padding: "10px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" },
  nextButtonDisabled: { background: "#C9D6D1", color: "#fff", border: "none", borderRadius: 999, padding: "10px 18px", fontSize: 13.5, fontWeight: 600, cursor: "not-allowed", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" },
  review: { maxWidth: 560 },
  reviewRow: { display: "flex", flexDirection: "column", gap: 2, padding: "10px 0", borderBottom: "1px solid #F0F2F1" },
  reviewLabel: { fontSize: 12, color: "#8A9199", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.03em" },
  reviewValue: { fontSize: 14, color: "#11241F", whiteSpace: "pre-wrap" },
};
