import { useState } from "react";
import { useTripSearch } from "../hooks/useTripSearch";
import { SearchHeader } from "./SearchHeader";
import { TripList } from "./TripList";
import { appendUniqueSearchCategory } from "../utils/tripText";

export function TouristSearchPage() {
  const [keywords, setKeywords] = useState("");
  const { trips, isLoading, error } = useTripSearch(keywords);

  const addCategoryToSearch = (category) => {
    setKeywords((currentKeywords) =>
      appendUniqueSearchCategory(currentKeywords, category)
    );
  };

  return (
    <main className="mx-auto w-[calc(100%-32px)] max-w-[1120px] py-5 pb-16 sm:w-[calc(100%-48px)] sm:pt-7">
      <SearchHeader
        keywords={keywords}
        setKeywords={setKeywords}
      />
      <TripList
        trips={trips}
        isLoading={isLoading}
        error={error}
        onCategoryClick={addCategoryToSearch}
      />
    </main>
  );
}
