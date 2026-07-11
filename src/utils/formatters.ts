export function formatNumber(
  value: number,
): string {
  return new Intl.NumberFormat("pt-BR", {
    notation:
      value >= 1000 ? "compact" : "standard",
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatDate(
  value: string,
): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value))
}

export function formatAccountAge(
  value: string,
): string {
  const createdAt = new Date(value)
  const currentDate = new Date()

  const months =
    (currentDate.getFullYear() -
      createdAt.getFullYear()) *
      12 +
    currentDate.getMonth() -
    createdAt.getMonth()

  if (months < 1) {
    return "menos de 1 mês"
  }

  if (months < 12) {
    return `${months} ${
      months === 1 ? "mês" : "meses"
    }`
  }

  const years = Math.floor(months / 12)

  return `${years} ${
    years === 1 ? "ano" : "anos"
  }`
}