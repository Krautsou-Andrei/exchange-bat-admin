export const UTC_OFFSET_CHOICES = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12;
  const sign = offset >= 0 ? "+" : "";
  const value = `UTC${sign}${offset}`;
  const name = offset === 0 ? "UTC" : `${sign}${offset}`;

  return { id: value, name };
});
