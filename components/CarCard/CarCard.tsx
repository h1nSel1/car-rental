import Image from "next/image";
import Link from "next/link";

import { Car } from "@/types/car";
import { useCarStore } from "@/store/useCarStore";

import css from "./CarCard.module.css";

interface CarCardProps {
  car: Car;
}

/*
  Displays short car information inside catalog list.
*/
const CarCard = ({ car }: CarCardProps) => {
  const { favorites, toggleFavorite } = useCarStore();

  const isFavorite = favorites.includes(car.id);

  // Parse city and country from address
  const addressParts = car.address.split(", ");
  const city = addressParts.at(-2) ?? "";
  const country = addressParts.at(-1) ?? "";

  // Format mileage
  const mileage =
    car.mileage >= 1000
      ? `${Math.floor(car.mileage / 1000)} ${String(car.mileage).slice(-3)}`
      : car.mileage.toString();

  return (
    <div className={css.card}>
      <div className={css.imageWrapper}>
        <Image
          src={car.img}
          alt={`${car.brand} ${car.model}`}
          fill
          className={css.image}
          sizes="(max-width: 768px) 100vw, 276px"
        />

        <button
          type="button"
          className={css.favoriteBtn}
          onClick={() => toggleFavorite(car.id)}
          aria-label="Toggle favorite"
        >
          <svg
            width="16"
            height="16"
            className={isFavorite ? css.iconActive : css.iconNormal}
          >
            <use href={`/icons.svg#${isFavorite ? "Love-blue" : "Love"}`} />
          </svg>
        </button>
      </div>

      <div className={css.info}>
        <div className={css.titleLine}>
          <h3 className={css.title}>
            {car.brand} <span className={css.accent}>{car.model}</span>,{" "}
            {car.year}
          </h3>
          <span className={css.price}>${car.rentalPrice}</span>
        </div>

        <div className={css.details}>
          <span>{city}</span> | <span>{country}</span> |{" "}
          <span>{car.rentalCompany}</span>
        </div>

        <div className={css.details}>
          <span>{car.type}</span> | <span>{mileage} km</span>
        </div>
      </div>

      <Link href={`/catalog/${car.id}`} className={css.readMoreBtn}>
        Read more
      </Link>
    </div>
  );
};

export default CarCard;
