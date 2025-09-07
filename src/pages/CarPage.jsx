import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import data from "../data.json";
import { normalizeCars } from "../utils/parseFeed";

export default function CarPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch("https://ajaxgeo.cartrawler.com/ctabe/cars.json");
        const json = await res.json();
        const { cars } = normalizeCars(json);
        
        // Try both encoded and decoded ID matching
        const decodedId = decodeURIComponent(id);
        const foundCar = cars.find(c => 
          c.id === decodedId || 
          encodeURIComponent(c.id) === id ||
          c.id === id
        );
        
        console.log("Looking for car with ID:", id);
        console.log("Decoded ID:", decodedId);
        console.log("Available car IDs:", cars.map(c => c.id).slice(0, 3));
        console.log("Found car:", foundCar);
        
        setCar(foundCar || null);
      } catch (e) {
        console.error("Error loading cars:", e);
        const { cars } = normalizeCars(data);
        const decodedId = decodeURIComponent(id);
        const foundCar = cars.find(c => 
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
  if (!car) return (
    <div className="error">
      <p>Car not found</p>
      <p>ID: {id}</p>
      <Link to="/" className="back-link">← Back to Car List</Link>
    </div>
  );

  return (
    <div className="car-detail">
      <Link to="/" className="back-link">← Back to Car List</Link>
      
      {car.pictureUrl && (
        <img className="detail-image" src={car.pictureUrl} alt={car.model} />
      )}
      
      <h1>{car.vendor} — {car.model}</h1>
      
      <div className="price-display">
        <span className="price">{Intl.NumberFormat(undefined, { 
          style: "currency", 
          currency: car.currency || "USD" 
        }).format(car.price)}</span>
      </div>
      
      <ul className="specs">
        <li><strong>Status:</strong> {car.status}</li>
        <li><strong>Passengers:</strong> {car.passengers}</li>
        <li><strong>Baggage:</strong> {car.baggage}</li>
        <li><strong>Doors:</strong> {car.doorCount}</li>
        <li><strong>Fuel Type:</strong> {car.fuelType}</li>
        <li><strong>Transmission:</strong> {car.transmission}</li>
        <li><strong>Drive Type:</strong> {car.driveType}</li>
        <li><strong>Air Conditioning:</strong> {car.airConditioned ? "Yes" : "No"}</li>
        <li><strong>Vehicle Code:</strong> {car.code}</li>
        <li><strong>Vendor:</strong> {car.vendor}</li>
      </ul>
    </div>
  );
}
