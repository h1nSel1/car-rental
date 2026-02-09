"use client";

import { useEffect, useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { fetchCars, fetchBrands, FilterValues } from "@/lib/api";
import { useCarStore } from "@/store/useCarStore";

import CarList from "@/components/CardList/CarList";
import SearchBox from "@/components/SearchBox/SearchBox";
import Loader from "@/components/Status/Loader";
import ErrorMessage from "@/components/Status/ErrorMessage";
import EmptyState from "@/components/Status/EmptyState";

import css from "./page.module.css";

const CatalogClient = () => {
  const { filters, cars, setCars, setFilters, resetCars } = useCarStore();

  const [limit, setLimit] = useState(12);

  /* Load brands */
  const { data: brands = [] } = useQuery({
    queryKey: ["brands"],
    queryFn: fetchBrands,
  });

  /* Load cars */
  const { data, isFetching, isError } = useQuery({
    queryKey: ["cars", filters, limit],
    queryFn: () => fetchCars({ ...filters, page: 1, limit }),
    placeholderData: keepPreviousData,
  });

  /* Sync store with fetched data */
  useEffect(() => {
    if (data && data.cars !== cars) {
      setCars(data.cars);
    }
  }, [data, cars, setCars]);

  const handleSearch = (newFilters: FilterValues) => {
    resetCars();
    setFilters(newFilters);
    setLimit(12);
  };

  const handleLoadMore = () => {
    setLimit((prev) => prev + 12);
  };

  const hasMore = data ? cars.length < data.totalCars : false;

  return (
    <div className={css.app}>
      <section className={css.filterSection}>
        <SearchBox brands={brands} onSearch={handleSearch} />
      </section>

      <main className={css.main}>
        {isFetching && cars.length === 0 && <Loader />}

        {!isFetching && isError && <ErrorMessage />}

        {cars.length > 0 && <CarList cars={cars} />}

        {!isFetching && !isError && cars.length === 0 && data && <EmptyState />}

        {hasMore && (
          <div className={css.loadMoreWrapper}>
            {isFetching && cars.length > 0 && <Loader />}
            <button
              type="button"
              className={css.loadMoreBtn}
              onClick={handleLoadMore}
              disabled={isFetching}
            >
              Load more
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default CatalogClient;
