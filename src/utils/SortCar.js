export default function sortCars(cars, key) {
  if (!Array.isArray(cars)) return [];
  
  switch (key) {
    case "price":
      return [...cars].sort((a, b) => a.price - b.price);
    case "vendor":
      return [...cars].sort((a, b) => a.vendor.localeCompare(b.vendor));
    case "passengers":
      return [...cars].sort((a, b) => {
        const aPass = parseInt(a.passengers) || 0;
        const bPass = parseInt(b.passengers) || 0;
        return bPass - aPass;
      });
    case "model":
      return [...cars].sort((a, b) => a.model.localeCompare(b.model));
    default:
      return cars;
  }
}
