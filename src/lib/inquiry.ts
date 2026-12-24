/** Service and city are saved at the top of the message, so they show in the inquiries page. */
export const buildMessage = (f: { serviceType: string; city: string; message: string }) =>
  [
    f.serviceType && `Interested in: ${f.serviceType}`,
    f.city.trim() && `City or venue: ${f.city.trim()}`,
    f.message.trim(),
  ]
    .filter(Boolean)
    .join("\n");

/** event_date is a plain calendar date. Reading it as UTC showed it a day early in California. */
export const formatEventDate = (d: string) => {
  const [y, m, day] = d.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
