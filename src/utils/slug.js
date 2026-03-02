export const toSlug = (text) => {
  // Jika text tidak ada, kembalikan string kosong agar tidak error
  if (!text) return ""; 
  
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};