export function formatDateDisplayDate(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Unknown";

  const display = date
    .toLocaleDateString("sv-SE", {
      day: "numeric",
      month: "short",
    })
    .replace(".", "");

  return display;
}
