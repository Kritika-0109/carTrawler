import { Link } from "react-router-dom";

export default function CarCard({ car }) {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: car.currency || "USD",
  });

  const formatted = formatter.format(car.price);
  const [symbol, amount] = formatted.includes("$")
    ? formatted.split("$")
    : ["", formatted];

  return (
    <Link to={`/car/${encodeURIComponent(car.id)}`} className="car-card">
      {car.pictureUrl && (
        <img
          className="car-image"
          src={car.pictureUrl}
          alt={car.model}
          loading="lazy"
        />
      )}
      <div className="car-content">
        <h3 className="car-title">
          {car.vendor} — {car.model}
        </h3>
        <span className="price">
          {car.currency}: ${amount}
        </span>
        <div className="car-attrs">
          <span className="pill">{car.transmission}</span>
          <span className="pill">{car.fuelType}</span>
          <span className="pill">
            <img className="icon" src="/icons/person.svg" alt="" aria-hidden="true" />
            {car.passengers}
          </span>
          {typeof car.baggage === "number" && (
            <span className="pill">
              <img className="icon" src="/icons/bag.svg" alt="" aria-hidden="true" />
              {car.baggage}
            </span>
          )}
          {car.airConditioned && <span className="pill">A/C</span>}
        </div>
      </div>
    </Link>
  );
}

