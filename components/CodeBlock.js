export default function CodeBlock({ code, numbers = true }) {
  return (
    <pre className="code">
      {code.split('\n').map((l, i) => (
        <div key={i}>
          {numbers && <span className="ln">{i + 1}</span>}
          {l}
        </div>
      ))}
    </pre>
  );
}
