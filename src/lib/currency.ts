export const formatCurrency = (value: number, locale = "es-US", currency = "ARS") =>
  new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(value)
