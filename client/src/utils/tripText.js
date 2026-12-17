export function truncateDescription(description = "", maxLength = 100) {
  if (description.length <= maxLength) {
    return description;
  }

  return `${description.slice(0, maxLength - 1)}…`;
}

export function appendUniqueSearchCategory(searchText = "", category = "") {
  const normalizedCategory = category.trim();
  if (!normalizedCategory) {
    return searchText.trim();
  }

  const escapedCategory = normalizedCategory.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const categoryPattern = new RegExp(
    `(^|\\s)${escapedCategory}(?=$|\\s)`
  );

  if (categoryPattern.test(searchText.trim())) {
    return searchText.trim();
  }

  return searchText.trim()
    ? `${searchText.trim()} ${normalizedCategory}`
    : normalizedCategory;
}
