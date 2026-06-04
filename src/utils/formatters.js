// Shared formatting utilities

/**
 * Format a number as Thai Baht currency string.
 * @param {number} amount
 * @returns {string} e.g. "150,000.00 บาท"
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 2,
  }).format(amount).replace('฿', '') + ' บาท';
}

/**
 * Format a Date to Thai locale display string.
 * @param {Date|string} date
 * @param {Intl.DateTimeFormatOptions} [options]
 * @returns {string}
 */
export function formatThaiDate(date, options = { year: 'numeric', month: 'long', day: 'numeric' }) {
  if (!date) return '-';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('th-TH', options);
}
