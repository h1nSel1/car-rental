/* ================================
   Car domain types
================================ */

export interface Car {
  id: string;
  year: number;
  brand: string;
  model: string;
  type: string;
  img: string;
  description: string;
  fuelConsumption: string;
  engineSize: string;
  accessories: string[];
  functionalities: string[];
  rentalPrice: string;
  rentalCompany: string;
  address: string;
  rentalConditions: string[];
  mileage: number;
}

/* Cars list API response */
export interface CarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}

/* Brands API response */
export type BrandsResponse = string[];

/* ================================
   Format helpers
================================ */

/* Extract numeric part of id */
export const formatId = (id: string): string => {
  if (!id) return "";
  return id.replace(/\D/g, "").slice(0, 4);
};

/* Format mileage with spaces */
export const formatMileage = (mileage: number): string => {
  if (Number.isNaN(mileage)) return "0";
  return mileage.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};
