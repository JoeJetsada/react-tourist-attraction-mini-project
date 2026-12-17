export function SearchHeader({ keywords, setKeywords }) {
  return (
    <header className="mx-auto mb-7 w-full sm:mb-[38px] sm:max-w-[820px]">
      <h1 className="mb-[22px] text-center text-[clamp(2.2rem,5vw,3rem)] font-bold tracking-[-0.04em] text-[#39a5df]">
        เที่ยวไหนดี
      </h1>
      <label
        className="mb-[5px] block text-[0.9rem] font-semibold text-[#454545]"
        htmlFor="trip-search"
      >
        ค้นหาที่เที่ยว
      </label>
      <input
        id="trip-search"
        className="w-full rounded-none border-0 border-b border-[#c9c9c9] bg-transparent px-2.5 pb-2.5 pt-3 text-center font-[inherit] text-[#242424] transition-colors placeholder:text-[#999] focus:border-[#39a5df] focus:outline-none"
        type="search"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={keywords}
        onChange={(event) => setKeywords(event.target.value)}
      />
    </header>
  );
}
