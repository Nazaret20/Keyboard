import "./keycap.css";

export default function Keycap({ value, onClick, children, className }) {
  return (
    <button
      className={`keycap ${className || ""}`}
      onClick={() => onClick(value)}
    >
      {children || value}
    </button>
  );
}
