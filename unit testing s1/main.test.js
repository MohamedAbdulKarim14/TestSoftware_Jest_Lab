const { calculateDiscount } = require('./main');

// A "test suite" groups related tests
describe('calculateDiscount', () => {

    // Happy path
    test('applies 20% discount to $100', () => {
        const result = calculateDiscount(100, 20);
        expect(result).toBe(80);
    });

    // Edge case: 0% discount
    test('returns original price when discount is 0', () => {
        expect(calculateDiscount(50, 0)).toBe(50);
    });

    // Edge case: 100% discount (free)
    test('returns 0 when discount is 100%', () => {
        expect(calculateDiscount(200, 100)).toBe(0);
    });

    // Error cases
    test('throws on negative price', () => {
        expect(() => calculateDiscount(-10, 20))
            .toThrow('Price cannot be negative');
    });

    test('throws when discount exceeds 100', () => {
        // check again
        const result = calculateDiscount(100, 150);

        expect(() => calculateDiscount(100, 150))
            .toThrow('Discount must be between 0 and 100');
    });

});

describe('calculateDiscount2', () => {
    test('applies 20% discount to $100', () => {
        
        const result = calculateDiscount(100, 20);
        expect(result).toBe(80);
    });
});