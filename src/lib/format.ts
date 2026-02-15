export function toTitleCase(value: unknown) {
  const text = typeof value === "string" ? value : String(value ?? "");
  if (!text) return "";
  return text
    .replace(/[-_]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
}
