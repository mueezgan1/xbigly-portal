export default function SectionPlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <main style={styles.main}>
      <h1 style={styles.title}>{title}</h1>
      <p style={styles.desc}>{description}</p>
      <div style={styles.notice}>
        This section is under construction. Content and functionality for{" "}
        {title} will be added here next.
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
    marginBottom: 28,
    maxWidth: 560,
  },
  notice: {
    background: "#FBF0DE",
    color: "#8a611f",
    border: "1px solid #f0dcb3",
    borderRadius: 10,
    padding: "16px 20px",
    fontSize: 13.5,
    maxWidth: 560,
  },
};
