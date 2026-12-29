const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export const getStoredUser = () => read("userData", null);
export const getStoredCart = () => read("cart", []) || [];
export const getStored = read;
export const store = (key, value) =>
  localStorage.setItem(key, JSON.stringify(value));
