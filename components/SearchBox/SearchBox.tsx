"use client";

import * as Select from "@radix-ui/react-select";
import { useState } from "react";

import css from "./SearchBox.module.css";
import { FilterValues } from "@/lib/api";
import { useCarStore } from "@/store/useCarStore";

interface SearchBoxProps {
  brands: string[];
  onSearch: (filters: FilterValues) => void;
}

const PRICE_OPTIONS: number[] = Array.from(
  { length: 13 },
  (_, i) => 30 + i * 10,
);

/* Format mileage for input display */
const formatMileage = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  return digits ? Number(digits).toLocaleString("en-US") : "";
};

/* Parse mileage input to digits only */
const parseMileage = (value: string): string => value.replace(/\D/g, "");

const SearchBox = ({ brands, onSearch }: SearchBoxProps) => {
  const { filters: storeFilters, setFilters } = useCarStore();
  const [localFilters, setLocalFilters] = useState<FilterValues>(storeFilters);

  const updateFilter = (key: keyof FilterValues, value: string) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(localFilters);
    onSearch(localFilters);
  };

  return (
    <section className={css.container}>
      <form className={css.form} onSubmit={handleSubmit}>
        {/* Brand */}
        <div className={css.filterGroup}>
          <label className={css.label}>Car brand</label>
          <Select.Root
            value={localFilters.brand || ""}
            onValueChange={(v) => updateFilter("brand", v)}
          >
            <Select.Trigger className={css.selectTrigger}>
              <Select.Value placeholder="Choose a brand" />
              <svg className={css.chevronIcon} aria-hidden>
                <use href="/icons.svg#Down" />
              </svg>
            </Select.Trigger>
            <Select.Content className={css.selectContent}>
              <Select.Viewport className={css.selectViewport}>
                {brands.map((brand) => (
                  <Select.Item
                    key={brand}
                    value={brand}
                    className={css.selectItem}
                  >
                    <Select.ItemText>{brand}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Root>
        </div>

        {/* Price */}
        <div className={css.filterGroup}>
          <label className={css.label}>Price / 1 hour</label>
          <Select.Root
            value={localFilters.rentalPrice || ""}
            onValueChange={(v) => updateFilter("rentalPrice", v)}
          >
            <Select.Trigger className={css.selectTrigger}>
              <Select.Value placeholder="Choose a price" />
              <svg className={css.chevronIcon} aria-hidden>
                <use href="/icons.svg#Down" />
              </svg>
            </Select.Trigger>
            <Select.Content className={css.selectContent}>
              <Select.Viewport className={css.selectViewport}>
                {PRICE_OPTIONS.map((price) => (
                  <Select.Item
                    key={price}
                    value={String(price)}
                    className={css.selectItem}
                  >
                    <Select.ItemText>To ${price}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Root>
        </div>

        {/* Mileage */}
        <div className={css.filterGroup}>
          <label className={css.label}>Car mileage / km</label>
          <div className={css.mileageContainer}>
            <div className={css.inputWrapper}>
              <span className={css.inputPrefix}>From</span>
              <input
                className={css.mileageInputLeft}
                type="text"
                inputMode="numeric"
                value={formatMileage(localFilters.minMileage)}
                onChange={(e) =>
                  updateFilter("minMileage", parseMileage(e.target.value))
                }
              />
            </div>

            <div className={css.inputWrapper}>
              <span className={css.inputPrefix}>To</span>
              <input
                className={css.mileageInputRight}
                type="text"
                inputMode="numeric"
                value={formatMileage(localFilters.maxMileage)}
                onChange={(e) =>
                  updateFilter("maxMileage", parseMileage(e.target.value))
                }
              />
            </div>
          </div>
        </div>

        <button type="submit" className={css.searchBtn}>
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBox;
