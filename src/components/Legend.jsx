export default function Legend({ pickup, return: returnLoc }) {
  return (
    <div className="legend">
      <div className="legend-item"><span className="label">Pickup</span><span className="value">{pickup}</span></div>
      <div className="legend-item"><span className="label">Return</span><span className="value">{returnLoc}</span></div>
    </div>
  );
}
