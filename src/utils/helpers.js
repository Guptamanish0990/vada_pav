// ===================== src/utils/helpers.js =====================
export const currency = (amount) => {
  return `₹${Number(amount || 0).toFixed(0)}`;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN');
};