import { generateKzIIN } from "./kzIin";

export type ServiceType = "leasing" | "leaseback";

export function buildApplication(serviceType: ServiceType) {
  const rnd = Math.floor(Math.random() * 1_000_000);

  const phoneSuffix = String(Math.floor(Math.random() * 10_000_000)).padStart(7, "0");
  const phone = `+7707${phoneSuffix}`;

  return {
    service: {
      serviceType,
      commissionType: "",
      invoiceDay: null,
      firstPayment: { amount: 2000000, currency: "KZT" },
      score: null,
      amount: { amount: 8000000, currency: "KZT" },
      term: { value: 60, unit: "month" },
    },
    client: {
      phone,
      clientIdentificator: generateKzIIN({ gender: "f" }),
      clientType: "p",
      email: `testdd${rnd}@gmail.com`,
      language: "ru",
      name: "Дарья",
      surname: "Автотест",
      fathersName: "",
    },
    vehicle: {
      vin_no: "",
      carData: null,
      plate_no: null,
      vehicleType: null,
      creatingType: null,
      mark: "Toyota",
      model: "Camry",
      body_type: null,
      fuel_type: "petrol",
      year: "2023",
      transmission_type: null,
      engine_capacity: "1.2",
      url: null,
      drive_side: null,
      price: "10000000",
      mileage: null,
      car_weight: null,
      technical_certificate_no: null,
    },
  };
}
