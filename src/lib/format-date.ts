const formatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatDate(isoDate: string) {
  return formatter.format(new Date(isoDate));
}
