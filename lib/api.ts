import axios from "axios";
import { Car, BrandsResponse } from "@/types/car";

/* ================================
   API client
================================ */

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
});

/* ================================
   Types
================================ */

export interface FilterValues {
  brand: string;
  rentalPrice: string;
  minMileage: string;
  maxMileage: string;
}

export interface FetchCarsParams extends Partial<FilterValues> {
  page?: number;
  limit?: number;
}

export interface FetchCarsResponse {
  cars: Car[];
  totalCars: number;
  page: number;
  totalPages: number;
}

/* ================================
   Requests
================================ */

/* Fetch cars list */
export const fetchCars = async ({
  page = 1,
  limit = 12,
  brand,
  rentalPrice,
  minMileage,
  maxMileage,
}: FetchCarsParams): Promise<FetchCarsResponse> => {
  const { data } = await api.get<FetchCarsResponse>("cars", {
    params: {
      page,
      limit,
      brand: brand || undefined,
      rentalPrice: rentalPrice || undefined,
      minMileage: minMileage || undefined,
      maxMileage: maxMileage || undefined,
    },
  });

  return data;
};

/* Fetch single car by id */
export const fetchCarById = async (id: string): Promise<Car> => {
  const { data } = await api.get<Car>(`cars/${id}`);
  return data;
};

/* Fetch available brands */
export const fetchBrands = async (): Promise<BrandsResponse> => {
  const { data } = await api.get<BrandsResponse>("brands");
  return data;
};
