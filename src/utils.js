// src/utils.js
export const SHREYA_PHOTO = "/shreya_photo.jpg"; ;

export const C = {
  bg: "#f4f0ea",
  black: "#0a0a0a",
  pink: "#ff2d78",
  cyan: "#00e5ff",
  yellow: "#ffe600",
  lime: "#b8ff3a",
  purple: "#b14aff",
  white: "#fafaf5",
};

export const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};