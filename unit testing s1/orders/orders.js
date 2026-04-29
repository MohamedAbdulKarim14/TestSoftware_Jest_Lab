function summariseOrders(orders) {
    const sorted = [...orders].sort((a, b) => b.amount - a.amount);
    const total  = orders.reduce((sum, o) => sum + o.amount, 0);
    return { sorted: sorted, total: total };
  }
  
  module.exports = { summariseOrders };