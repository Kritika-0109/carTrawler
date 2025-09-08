import { useState, useEffect } from "react";
import CarList from "../components/CarList";
import SortDropdown from "../components/SortDropdown";
import Legend from "../components/Legend";
import data from "../data.json"; // fallback to local
import { normalizeCars } from "../utils/parseFeed";

export default function Home() {
  const [cars, setCars] = useState([]);
  const [sortKey, setSortKey] = useState("price");
  const [pickup, setPickup] = useState("");
  const [returnLoc, setReturnLoc] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pickupTime, setPickupTime] = useState("");
  const [returnTime, setReturnTime] = useState("");

  useEffect(() => {
    const loadCars = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          "https://ajaxgeo.cartrawler.com/ctabe/cars.json"
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const { cars, pickup, returnLoc, pickupTime, returnTime } =
          normalizeCars(json);
        setCars(cars);
        setPickup(pickup);
        setReturnLoc(returnLoc);
        setPickupTime(pickupTime);
        setReturnTime(returnTime);
        setReturnTime(returnTime);
      } catch (err) {
        console.warn("API failed, using fallback data:", err);
        setError("Using offline data");
        const { cars, pickup, returnLoc } = normalizeCars(data);
        setCars(cars);
        setPickup(pickup);
        setReturnLoc(returnLoc);
      } finally {
        setLoading(false);
      }
    };

    loadCars();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading cars...</div>
      </div>
    );
  }

  return (
    <div className="container">
      {error && <div className="error-banner">{error}</div>}
      <Legend
        pickup={pickup}
        pickupTime={pickupTime}
        returnLoc={returnLoc}
        returnTime={returnTime}
      />
      <SortDropdown sortKey={sortKey} onChange={setSortKey} />
      <CarList cars={cars} sortKey={sortKey} />
    </div>
  );
}
