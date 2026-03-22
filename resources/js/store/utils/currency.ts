const pesoFormatter = new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});

export function formatPHP(value: number | string): string {
    const numericValue = typeof value === 'string' ? Number(value) : value;

    return pesoFormatter.format(
        Number.isFinite(numericValue) ? numericValue : 0,
    );
}
