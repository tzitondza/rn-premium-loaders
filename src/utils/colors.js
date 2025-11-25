export const premiumColors = [
  "#FF6FD8",
  "#6FB1FC",
  "#FFC778",
  "#B47CFF",
  "#FF8F8F",
  "#6FFFC1",
  "#A6E3FF",
];

/**
 * getColor - returns the resolved color to use for animation
 * @param {string | undefined} color - user override
 * @param {boolean} darkMode - whether dark mode is enabled
 * @param {string} fallback - fallback color to use if none supplied
 * @returns {string}
 */
export const getColor = (color, darkMode = false, fallback = "#FF6FD8") => {
  if (typeof color === "string" && color.trim().length > 0) return color;
  if (darkMode) return "#8A79FF"; // a premium dark-tone fallback
  return fallback;
};
