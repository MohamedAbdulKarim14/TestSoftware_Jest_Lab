function filterByCategory(products, category) {
    if (!Array.isArray(products)) throw new Error('products must be an array');
    return products.filter(p => p.category === category);
  }
  
  module.exports = { filterByCategory };