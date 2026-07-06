export const COLOR = {
  WHITE: "#FFFFFF",
  LIGHT: "#D9D9D9",
  GREY: "#4D4D4D",
  PRIMARY: "#EF6F17",
  BLACK: "#000000",
  MALE: "#017AFF",
  FEMALE: "#FF016F",
  SAFE: "#48F509",
  DANGER: "#D2042D",
  MALE_BG: "#D4E6FA",
  FEMALE_BG: "#FFDBEB",
  SAFE_BG: "#DDFFD1",
  DANGER_BG: "#FFB4D5",
};

export const RADIUS = "clamp(4px, 1vw, 10px)";

export const SPACING = {
  XS: "4px",
  S: "8px",
  M: "10px",
  L: "16px",
  XL: "20px",
};

export const PADDING = {
  RECT: `${SPACING.S} ${SPACING.M}`,
};

const WIDTH = {
  MOBILE: "768px",
  TABLET: "1024px",
  DESKTOP: "2560px",
};

export const DEVICE = {
  MOBILE: `@media (max-width: ${WIDTH.MOBILE})`,
  TABLET: `@media (max-width: ${WIDTH.TABLET})`,
  DESKTOP: `@media (max-width: ${WIDTH.DESKTOP})`,
};
