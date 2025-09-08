import { formatDateTime } from "../utils/formateDate"
export default function Legend({ pickup, pickupTime, returnLoc, returnTime }) {
  const formattedPickupTime = formatDateTime(pickupTime);
  const formattedReturnTime = formatDateTime(returnTime);

  return (
    <div className="legend">
      <div className="legend-item">
        <img
          src="/icons/plane.svg"
          alt=""
          className="icon"
          aria-hidden="true"
        />
        <div>
          <div>
            <span className="label">Pickup Location: </span>
            <span className="value">{pickup}</span>
          </div>
          <div>
            <span className="label">Pickup Time: </span>
             <span className="value">{formatDateTime(pickupTime)}</span>
          </div>
        </div>
      </div>

      <div className="legend-item">
        <img
          src="/icons/plane.svg"
          alt=""
          className="icon"
          aria-hidden="true"
        />
        <div>
          <div>
            <span className="label">Return Location: </span>
            <span className="value">{returnLoc}</span>
          </div>
          <div>
            <span className="label">Return Time: </span>
            <span className="value">{formatDateTime(returnTime)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
