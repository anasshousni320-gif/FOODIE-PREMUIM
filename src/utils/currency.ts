export type Currency = 'INR' | 'USD';

export const formatPrice = (priceInINR: number, currency: Currency): string => {
  if (currency === 'USD') {
    // Elegant standard US pricing conversion (~$1 = ₹20 scaled for menu parity)
    const usd = (priceInINR * 0.05).toFixed(2);
    return `$${usd}`;
  }
  return `₹${priceInINR}`;
};

export const convertPrice = (priceInINR: number, currency: Currency): number => {
  if (currency === 'USD') {
    return parseFloat((priceInINR * 0.05).toFixed(2));
  }
  return priceInINR;
};
