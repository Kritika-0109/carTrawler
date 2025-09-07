import CarCard from "./CarCard";
import sortCars from "../utils/SortCar";

export default function CarList({ cars, sortKey }) {
  const sorted = sortCars(cars, sortKey);

  return (
    <div className="car-list">
      {sorted.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
