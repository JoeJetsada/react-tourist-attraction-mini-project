import { ExternalLink } from "./ExternalLink";

export function TripImages({ trip }) {
  const mainPhoto = trip.photos?.[0];

  return (
    <ExternalLink
      href={trip.url}
      label={`ดูรายละเอียด ${trip.title}`}
      className="col-span-2 block aspect-[1.65] overflow-hidden rounded-[20px] bg-[#edf4f7] md:col-span-1 md:aspect-[1.24] md:rounded-[24px]"
    >
      {mainPhoto ? (
        <img
          className="block h-full w-full object-cover transition-transform duration-200 hover:scale-[1.035]"
          src={mainPhoto}
          alt={trip.title}
        />
      ) : (
        <div className="grid h-full place-items-center text-[#777]">
          ไม่มีรูปภาพ
        </div>
      )}
    </ExternalLink>
  );
}
