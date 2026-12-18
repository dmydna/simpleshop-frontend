export default function JsonViewer({ data }) {
  const formatted = JSON.stringify(data, null, 2);

  return (
    <pre
      style={{
        margin: 0,
/*        padding: "1rem",*/
        borderRadius: "8px",
/*        color: "#e2e8f0",*/
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
        fontSize: "0.875rem",
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",      // respeta saltos y ajusta líneas largas
        overflowX: "auto",           // o usá "nowrap" si preferís scroll horizontal
      }}
    >
      <code>{formatted}</code>
    </pre>
  );
}