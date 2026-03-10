export const formatCurrency = (value) => {
  if (value === undefined || value === null) return '€0';
  return `€${value.toLocaleString()}`;
};

export const formatCompactCurrency = (value) => {
  if (!value) return '€0k';
  return `€${value / 1000}k`; // Transforme 30000 en 30k
};

export const formatPercentage = (value) => {
  if (!value) return '0%';
  return `${value.toString().replace('.0', '')}%`;
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
};