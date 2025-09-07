import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  return (
    <Link to={`/car/${encodeURIComponent(car.id)}`} className="car-card">
      {car.pictureUrl ? (
        <img className="car-image" src={car.pictureUrl} alt={car.model} loading="lazy" />
      ) : null}
      <div className="car-content">
        <h3 className="car-title">{car.vendor} — {car.model}</h3>
        <div className="car-attrs">
          <span className="price">{Intl.NumberFormat(undefined, { style: "currency", currency: car.currency || "USD" }).format(car.price)}</span>
          <span className="pill">{car.transmission}</span>
          <span className="pill">{car.fuelType}</span>
          <span className="pill">Passengers: {car.passengers}</span>
          {car.airConditioned ? <span className="pill">A/C</span> : null}
        </div>
      </div>
    </Link>
  );
}
