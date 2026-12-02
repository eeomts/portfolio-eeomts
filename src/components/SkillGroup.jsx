export default function SkillGroup({ title, items = [], highlight = false }) {
  return (
    <div className={`mm-skill${highlight ? ' mm-skill--highlight' : ''}`}>
      <h3 className="mm-skill__title">{title}</h3>
      <p className="mm-skill__items">{items.join(' / ')}</p>
    </div>
  );
}
