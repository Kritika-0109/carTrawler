export function normalizeCars(apiResponse) {
  if (!Array.isArray(apiResponse))
    return {
      cars: [],
      pickup: "",
      returnLoc: "",
      pickupTime: "",
      returnTime: "",
    };

  const core = apiResponse[0]?.VehAvailRSCore;
  const pickup = core?.VehRentalCore?.PickUpLocation?.["@Name"] || "";
  const returnLoc = core?.VehRentalCore?.ReturnLocation?.["@Name"] || "";
  const pickupTime =
    core && core.VehRentalCore ? core.VehRentalCore["@PickUpDateTime"] : "";
  const returnTime =
    core && core.VehRentalCore ? core.VehRentalCore["@ReturnDateTime"] : "";
  console.log("API response:", apiResponse[0]);
  console.log("VehRentalCore:", apiResponse[0]?.VehAvailRSCore?.VehRentalCore);

  const cars = [];

  for (const vendorAvail of core?.VehVendorAvails || []) {
    const vendorName = vendorAvail?.Vendor?.["@Name"] || "";
    const vendorCode = vendorAvail?.Vendor?.["@Code"] || "";

    for (const avail of vendorAvail?.VehAvails || []) {
      const vehicle = avail?.Vehicle || {};
      const total = avail?.TotalCharge || {};
      const vehicleCode = vehicle?.["@Code"] || "";
      const model = vehicle?.VehMakeModel?.["@Name"] || "";
      const id = `${vendorCode}:${vehicleCode}:${model}`;

      cars.push({
        id,
        vendor: vendorName,
        status: avail?.["@Status"] || "",
        airConditioned: vehicle?.["@AirConditionInd"] === "true",
        transmission: vehicle?.["@TransmissionType"] || "",
        fuelType: vehicle?.["@FuelType"] || "",
        driveType: vehicle?.["@DriveType"] || "",
        passengers: vehicle?.["@PassengerQuantity"] || "",
        baggage: vehicle?.["@BaggageQuantity"] || "",
        doorCount: vehicle?.["@DoorCount"] || "",
        code: vehicle?.["@Code"] || "",
        model: vehicle?.VehMakeModel?.["@Name"] || "",
        pictureUrl: (vehicle?.PictureURL || "").trim(),
        price: Number(
          total?.["@EstimatedTotalAmount"] || total?.["@RateTotalAmount"] || 0
        ),
        currency: total?.["@CurrencyCode"] || "",
      });
    }
  }

  return { cars, pickup, returnLoc, pickupTime, returnTime };
}
