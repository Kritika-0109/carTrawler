export default function Legend({ pickup, return: returnLoc }) {
  return (
    <div className="legend">
      <div className="legend-item">
        <img src="/icons/plane.svg" alt="" className="icon" aria-hidden="true" />
        <div>
          <span className="label">Pickup: </span>
          <span className="value">{pickup}</span>
        </div>
      </div>
      <div className="legend-item">
        <img src="/icons/plane.svg" alt="" className="icon" aria-hidden="true" />
        <div>
          <span className="label">Return: </span>
          <span className="value">{returnLoc}</span>
        </div>
      </div>
    </div>
  );
}
