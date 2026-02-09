import { create } from "zustand";
import { persist } from "zustand/middleware";

import { Car } from "@/types/car";
import { FilterValues } from "@/lib/api";

/* ================================
   Store state
================================ */

interface CarStoreState {
  cars: Car[];
  filters: FilterValues;
  favorites: string[];

  setCars: (cars: Car[]) => void;
  setFilters: (filters: FilterValues) => void;
  toggleFavorite: (id: string) => void;
  resetCars: () => void;
  resetFilters: () => void;
}

/* ================================
   Store implementation
================================ */

export const useCarStore = create<CarStoreState>()(
  persist(
    (set) => ({
      cars: [],
      filters: {
        brand: "",
        rentalPrice: "",
        minMileage: "",
        maxMileage: "",
      },
      favorites: [],

      setCars: (cars) => set({ cars }),

      setFilters: (filters) => set({ filters }),

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((favId) => favId !== id)
            : [...state.favorites, id],
        })),

      resetCars: () => set({ cars: [] }),

      resetFilters: () =>
        set({
          filters: {
            brand: "",
            rentalPrice: "",
            minMileage: "",
            maxMileage: "",
          },
        }),
    }),
    {
      name: "car-storage",
      partialize: (state) => ({ favorites: state.favorites }),
    },
  ),
);
