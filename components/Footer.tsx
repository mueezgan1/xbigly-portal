export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <h3 style={styles.heading}>Contacts directory</h3>
        <div style={styles.grid}>
          <div style={styles.card}>
            <h4 style={styles.cardTitle}>Xbigly IT</h4>
            <Row name="General helpdesk" detail="xbl-it@xbiglylabs.co.za" />
            <Row name="Asset & equipment" detail="Jira Asset queue" />
            <Row name="App access requests" detail="Xbigly IT admin" />
            <Row name="Fingerprint enrollment" detail="Xbigly IT, on-site" />
          </div>
          <div style={styles.card}>
            <h4 style={styles.cardTitle}>Dis-Chem HQ IT</h4>
            <Row name="Microsoft / M365 issues" detail="HEAT call" />
            <Row name="VPN access & issues" detail="HEAT call + signed form" />
            <Row name="Network troubleshooting" detail="HEAT call" />
            <Row name="Contractor account setup" detail="via Xbigly IT" />
          </div>
        </div>
        <p style={styles.copyright}>
          Xbigly Helpdesk — internal tool, content owned by Xbigly IT Support
        </p>
      </div>
    </footer>
  );
}

function Row({ name, detail }: { name: string; detail: string }) {
  return (
    <div style={styles.row}>
      <span style={styles.rowName}>{name}</span>
      <span style={styles.rowDetail}>{detail}</span>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    borderTop: "1px solid #E1E5EA",
    padding: "48px 32px 32px",
    marginTop: 60,
  },
  inner: {
    maxWidth: 1040,
    margin: "0 auto",
  },
  heading: {
    fontSize: 18,
    marginBottom: 20,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  card: {
    background: "#fff",
    border: "1px solid #E1E5EA",
    borderRadius: 10,
    padding: 20,
  },
  cardTitle: {
    fontSize: 14,
    marginBottom: 12,
    color: "#275C54",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    padding: "8px 0",
    borderBottom: "1px solid #E1E5EA",
  },
  rowName: {
    fontWeight: 500,
  },
  rowDetail: {
    color: "#55606C",
  },
  copyright: {
    textAlign: "center",
    fontSize: 12,
    color: "#55606C",
    marginTop: 28,
  },
};
