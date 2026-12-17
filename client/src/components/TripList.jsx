import { TripCard } from "./TripCard";

export function TripList({ trips, isLoading, error, onCategoryClick }) {
  return (
    <section
      className="grid gap-8 sm:gap-9"
      aria-label="รายการสถานที่ท่องเที่ยว"
    >
      {isLoading && (
        <p className="my-3 text-center text-[#777]">
          กำลังค้นหาสถานที่ท่องเที่ยว...
        </p>
      )}

      {!isLoading && error && (
        <p className="my-3 text-center text-[#b42318]" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && trips.length === 0 && (
        <p className="my-3 text-center text-[#777]">
          ไม่พบสถานที่ท่องเที่ยวที่ตรงกับคำค้นหา
        </p>
      )}

      {!error &&
        trips.map((trip) => (
          <TripCard
            key={trip.eid || trip.url}
            trip={trip}
            onCategoryClick={onCategoryClick}
          />
        ))}
    </section>
  );
}
