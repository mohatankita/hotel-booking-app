export function formatDate(date) {
  const newDate = new Date(date);

  if (isNaN(newDate))
    return "Invalid date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(newDate);
}

export function calculateNights(checkIn, checkOut) {
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);

  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) / MS_PER_DAY
  )

  return nights;
}