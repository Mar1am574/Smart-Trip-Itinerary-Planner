export const makeId = () => crypto.randomUUID();

export const formatMinutes = (minutes = 0) =>
  `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

export const formatMoney = (amount = 0, currency = 'L.E.') => {
  const rates = { 'L.E.': 1, USD: 0.0205, EUR: 0.019 };
  const value = amount * (rates[currency] || 1);

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: currency === 'L.E.' ? 'EGP' : currency,
    maximumFractionDigits: 0
  }).format(value);
};

export const rollup = (activities = []) =>
  activities.reduce(
    (sum, item) => ({
      duration: sum.duration + Number(item.duration || 0),
      cost: sum.cost + Number(item.cost || 0)
    }),
    { duration: 0, cost: 0 }
  );

export const isTextEntry = element =>
  element?.matches?.('input, textarea, select, [contenteditable="true"]');

export const uid = makeId;
