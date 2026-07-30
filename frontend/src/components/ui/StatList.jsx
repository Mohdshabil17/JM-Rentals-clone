import './StatList.css';

// items: [{ label }]  — mirrors the "Our Target Markets" / "Sustainable Future" 2-col pattern
export default function StatList({ items = [] }) {
  return (
    <ul className="stat-list">
      {items.map((it) => (
        <li key={it.label} className="stat-list__item">
          <span className="stat-list__marker" aria-hidden="true" />
          {it.label}
        </li>
      ))}
    </ul>
  );
}
