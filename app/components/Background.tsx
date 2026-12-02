export default function Background() {
  return (
    <div
      className="fixed inset-0 -z-10"
      style={{
        background: `linear-gradient(
          to top,
          #16a34a 0%,
          #86efac 8%,
          #bae6fd 20%,
          #60a5fa 38%,
          #1e40af 54%,
          #1e1b4b 70%,
          #0f0a1e 85%,
          #000005 100%
        )`
      }}
    />
  );
}