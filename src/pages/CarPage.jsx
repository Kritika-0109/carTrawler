import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import data from "../data.json";
import { normalizeCars } from "../utils/parseFeed";

export default function CarPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatPrice = (amount, currency = "USD") => {
    const formatter = new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    });

    const formatted = formatter.format(amount);
    const [symbol, value] = formatted.includes("$")
      ? formatted.split("$")
      : ["", formatted];

    return `${currency}: $${value}`;
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://ajaxgeo.cartrawler.com/ctabe/cars.json");
        const json = await res.json();
        const { cars } = normalizeCars(json);

        const decodedId = decodeURIComponent(id);
        const foundCar = cars.find(
          (c) =>
            c.id === decodedId ||
            encodeURIComponent(c.id) === id ||
            c.id === id
        );

        setCar(foundCar || null);
      } catch (e) {
        const { cars } = normalizeCars(data);
        const decodedId = decodeURIComponent(id);
        const foundCar = cars.find(
          (c) =>
            c.id === decodedId ||
            encodeURIComponent(c.id) === id ||
            c.id === id
        );
        setCar(foundCar || null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <div className="loading">Loading car details...</div>;
  if (!car)
    return (
      <div className="error">
        <p>Car not found</p>
        <Link to="/" className="back-link">← Back to Car List</Link>
      </div>
    );

  return (
    <div className="car-detail">

      <div className="detail-header">
    <Link to="/" className="back-link">← Back to Car List</Link>
  </div>

      {car.pictureUrl && (
        <img className="detail-image" src={car.pictureUrl} alt={car.model} />
      )}

      <h2 className="car-detail-title">
        {car.vendor} — {car.model}
      </h2>

      <p className="price">{formatPrice(car.price, car.currency)}</p>

      <div className="specs-grid">
        <div className="spec-item">
          <img src="/icons/person.svg" className="icon" alt="" />
          <span>{car.passengers} Passengers</span>
        </div>
        <div className="spec-item">
          <img src="/icons/bag.svg" className="icon" alt="" />
          <span>{car.baggage} Bags</span>
        </div>
        <div className="spec-item">
          <img src="/icons/door.svg" className="icon" alt="" />
          <span>{car.doorCount} Doors</span>
        </div>
        <div className="spec-item">
          <img src="/icons/fuel.svg" className="icon" alt="" />
          <span>{car.fuelType}</span>
        </div>
        <div className="spec-item">
          <img src="/icons/transmission.svg" className="icon" alt="" />
          <span>{car.transmission}</span>
        </div>
        {car.airConditioned && (
          <div className="spec-item">
            <img src="/icons/snowflake.svg" className="icon" alt="" />
            <span>A/C</span>
          </div>
        )}
      </div>
    </div>
  );
}
