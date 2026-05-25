export default function PillGroup({ title, items, selected, onSelect, getLabel = item => item }) {
  if (!items || items.length === 0) return null
  return (
    <div className="pills-sec">
      <div className="pills-ttl">{title}</div>
      <div className="pills">
        {items.map((item, i) => (
          <div
            key={i}
            className={`pill${selected === i ? ' on' : ''}`}
            onClick={() => onSelect(i, item)}
          >
            {getLabel(item)}
          </div>
        ))}
      </div>
    </div>
  )
}
