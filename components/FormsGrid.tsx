"use client";

type FormDoc = {
  id: string;
  name: string;
  description: string;
  // Path to the blank PDF in /public/forms — null until we have the real file
  downloadUrl: string | null;
  recipientEmail: string;
};

const FORMS: FormDoc[] = [
  {
    id: "vpn-policy",
    name: "VPN Policy & Access Request",
    description:
      "Fill in, sign, and return this form to request VPN access.",
    downloadUrl: "/forms/vpn-policy.pdf",
    // TESTING — swap back to "zola.jiya@dischem.co.za" once confirmed working
    recipientEmail: "mueez.gani@xbiglylabs.co.za",
  },
  {
    id: "notebook-policy",
    name: "Notebook Acceptable Usage Policy",
    description:
      "Fill in, sign, and return this form if you've been issued a company laptop.",
    downloadUrl: "/forms/notebook-policy.pdf",
    // TESTING — swap back to "it@xbiglylabs.co.za" once confirmed working
    recipientEmail: "mueez.gani@xbiglylabs.co.za",
  },
];

function handleDownload(form: FormDoc) {
  if (!form.downloadUrl) {
    alert(`The blank template for "${form.name}" hasn't been added yet.`);
    return;
  }
  window.open(form.downloadUrl, "_blank");
}

function handleEmailIt(form: FormDoc) {
  const subject = encodeURIComponent(`Completed form: ${form.name}`);
  const body = encodeURIComponent(
    `Hi,\n\nPlease find my completed "${form.name}" attached.\n\n` +
      `(Don't forget to attach the file you saved before sending — your email ` +
      `client can't do this automatically.)\n\nThanks,`
  );
  window.location.href = `mailto:${form.recipientEmail}?subject=${subject}&body=${body}`;
}

export default function FormsGrid() {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>Forms</h1>
      <p style={styles.desc}>
        Download a form, fill it in and save it, then use "Email it in" to
        open a pre-filled email to the right person — just attach your saved
        file before sending.
      </p>

      <div style={styles.grid}>
        {FORMS.map((form) => (
          <div key={form.id} style={styles.card}>
            <h3 style={styles.cardTitle}>{form.name}</h3>
            <p style={styles.cardDesc}>{form.description}</p>
            <div style={styles.buttonRow}>
              <button
                style={form.downloadUrl ? styles.button : styles.buttonPending}
                onClick={() => handleDownload(form)}
              >
                {form.downloadUrl ? "Download form" : "Download (not added yet)"}
              </button>
              <button style={styles.buttonOutline} onClick={() => handleEmailIt(form)}>
                Email it in
              </button>
            </div>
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
    maxWidth: 620,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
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
  buttonRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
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
  buttonOutline: {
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
