export const FORMATTERS = {
  // 1234 5678 1234 5678 (máx. 16 dígitos)
  card: (val = "") =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim(),

  // MM/YY o DD/MM (4 dígitos -> XX/XX)
  dateShort: (val = "") => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  },

  // DD/MM/YYYY (8 dígitos -> XX/XX/XXXX)
  dateFull: (val = "") => {
    const digits = val.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  },
};