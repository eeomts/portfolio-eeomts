export default function Label({ slash = true, children }) {
  return (
    <span className="mm-label">
      {children}
      {slash && '/'}
    </span>
  );
}
