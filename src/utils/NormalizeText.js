export const NormalizeText = (name) => {
  return name?.toLowerCase().replace(/\b(\w)/g, (s) => s.toUpperCase());
};

export const firstNameOnly = (name) => {
  return name?.split(" ")[0];
};

export const firstName = (name) => {
  return firstNameOnly(NormalizeText(name));
};
