
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-GY', {
    style: 'currency',
    currency: 'GYD',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(amount)
}
