import { truncateDescription } from "../utils/tripText";
import { ExternalLink } from "./ExternalLink";
import { TripCategoryTags } from "./TripCategoryTags";
import { TripThumbnails } from "./TripThumbnails";

export function TripDetails({ trip, onCategorySelect }) {
  return (
    <div className="col-start-1 min-w-0 pt-0.5 md:col-auto">
      <h2 className="mb-1 text-[clamp(1.12rem,2vw,1.4rem)] font-bold leading-[1.45]">
        <ExternalLink
          href={trip.url}
          label={`ดูรายละเอียด ${trip.title}`}
          className="text-[#252525] no-underline hover:text-[#248fc8]"
        >
          {trip.title}
        </ExternalLink>
      </h2>

      <p className="m-0 line-clamp-2 text-[0.94rem] leading-[1.65] text-[#777]">
        {truncateDescription(trip.description)}
      </p>

      <ExternalLink
        href={trip.url}
        label={`อ่านต่อ ${trip.title}`}
        className="mt-0.5 inline-block text-[0.92rem] text-[#258fcb] underline decoration-1 underline-offset-2"
      >
        อ่านต่อ
      </ExternalLink>

      <TripCategoryTags
        categories={trip.tags}
        onCategorySelect={onCategorySelect}
      />
      <TripThumbnails photos={trip.photos} title={trip.title} />
    </div>
  );
}
