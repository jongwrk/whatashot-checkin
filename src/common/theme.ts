export const COLOR = {
  WHITE: "#FFFFFF",
  LIGHT: "#D9D9D9",
  GREY: "#4D4D4D",
  PRIMARY: "#EF6F17",
  MALE: "#017AFF",
  FEMALE: "#FF016F",
  SAFE: "#48F509",
  DANGER: "#D2042D",
  MALE_BG: "#D4E6FA",
  FEMALE_BG: "#FFDBEB",
  SAFE_BG: "#DDFFD1",
  DANGER_BG: "#FFB4D5",
};

export const RADIUS = "clamp(8px, 1.5vw, 10px)";

export const SPACING = {
  /**4px*/
  XS: "4px",
  /**8px*/
  S: "8px",
  /**10px*/
  M: "10px",
  /**16px*/
  L: "16px",
  /**20px*/
  XL: "20px",
};

export const PADDING = {
  RECT: `${SPACING.S} ${SPACING.M}`,
};

const WIDTH = {
  MOBILE: "1024px",
  TABLET: "1200px",
  DESKTOP: "2560px",
};

export const DEVICE = {
  MOBILE: `@media (max-width: ${WIDTH.MOBILE})`,
  TABLET: `@media (max-width: ${WIDTH.TABLET})`,
  DESKTOP: `@media (max-width: ${WIDTH.DESKTOP})`,
};
