export function TripCategoryTags({ categories = [], onCategorySelect }) {
  return (
    <div
      className="mt-[5px] flex flex-wrap items-baseline gap-x-[10px] gap-y-[5px] text-[0.86rem] text-[#777]"
      aria-label="หมวดหมู่"
    >
      <span className="text-[#888]">หมวด</span>
      {categories.map((category) => (
        <button
          type="button"
          className="border-0 bg-transparent p-0 text-inherit underline decoration-1 underline-offset-2 hover:text-[#248fc8]"
          key={category}
          onClick={() => onCategorySelect?.(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
