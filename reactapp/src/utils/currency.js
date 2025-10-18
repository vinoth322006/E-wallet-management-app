// Centralized currency configuration
export const CURRENCY_CONFIG = {
    locale: 'en-IN',
    currency: 'INR',
    symbol: '₹'
};

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
        style: 'currency',
        currency: CURRENCY_CONFIG.currency
    }).format(amount || 0);
};

export const formatNumber = (num) => {
    return new Intl.NumberFormat(CURRENCY_CONFIG.locale).format(num || 0);
};

export const TRANSACTION_LIMITS = {
    daily: 5000000, // ₹50,00,000
    monthly: 5000000, // ₹50,00,000
    single: 5000000, // ₹50,00,000
    topup: 5000000 // ₹50,00,000
};

export const QUICK_AMOUNTS = [1000, 5000, 10000, 25000, 50000, 100000];

export const DEFAULT_BALANCE = 0;