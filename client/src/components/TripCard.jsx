import { CopyTripLinkButton } from "./CopyTripLinkButton";
import { TripDetails } from "./TripDetails";
import { TripImages } from "./TripImages";

export function TripCard({ trip, onCategoryClick }) {
  return (
    <article className="grid grid-cols-[minmax(0,1fr)_40px] items-start gap-x-4 gap-y-3 md:grid-cols-[minmax(240px,0.86fr)_minmax(0,1.55fr)_44px] md:gap-8">
      <TripImages trip={trip} />
      <TripDetails
        trip={trip}
        onCategorySelect={onCategoryClick}
      />
      <CopyTripLinkButton
        tripUrl={trip.url}
        tripTitle={trip.title}
      />
    </article>
  );
}
