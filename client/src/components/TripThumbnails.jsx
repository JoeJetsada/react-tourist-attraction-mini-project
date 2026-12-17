export function TripThumbnails({ photos = [], title }) {
  return (
    <div
      className="mt-3.5 flex gap-2.5 md:gap-[18px]"
      aria-label="รูปภาพเพิ่มเติม"
    >
      {photos.slice(1, 4).map((photo, index) => (
        <img
          className="h-[min(24vw,80px)] w-[min(24vw,80px)] rounded-[11px] bg-[#edf4f7] object-cover md:h-[80px] md:w-[80px]"
          key={photo}
          src={photo}
          alt={`${title} รูปภาพที่ ${index + 2}`}
          loading="lazy"
        />
      ))}
    </div>
  );
}
