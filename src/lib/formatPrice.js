
export function formatPrice(pence) {
    return new Intl.NumberFormat('en-BG', {
            style: 'currency',
            currency: 'GBP'
        }).format(pence/100);
}