const { filterByCategory } = require('./shop');

// setup data
const products = [
    { id: 1, name: 'Laptop',   category: 'electronics', price: 999 },
    { id: 2, name: 'T-shirt',  category: 'clothing',     price: 29  },
    { id: 3, name: 'Phone',    category: 'electronics', price: 699 },
    { id: 4, name: 'Notebook', category: 'stationery',  price: 5   },
  ];
  
  describe('filterByCategory', () => {
  
    test.skip('returns only electronics', () => {
      const result = filterByCategory(products, 'electronics');
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('Laptop');
      expect(result[1].name).toBe('Phone');
    });
  
    test('returns empty array when no match', () => {
      const result = filterByCategory(products, 'furniture');
      expect(result).toEqual([]); // toEqual for arrays, not toBe
    });
  
    test('each result has the correct category', () => {
      const result = filterByCategory(products, 'electronics');
      result.forEach(item => {
        expect(item).toHaveProperty('category', 'electronics');
      });
    });
  
    test('throws when products is not an array', () => {
      expect(() => filterByCategory('oops', 'electronics'))
        .toThrow('products must be an array');
    });
  
  });