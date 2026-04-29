const { summariseOrders } = require('./orders');

// setup data
const orders = [
    { id: 'A', amount: 50  },
    { id: 'B', amount: 200 },
    { id: 'C', amount: 30  },
  ];
  
describe('summariseOrders', () => {
    test('returns the total amount of all orders', () => {
        const result = summariseOrders(orders);
        expect(result.total).toBe(280);
    });
    test('returns the sorted orders by amount', () => {
        const result = summariseOrders(orders);
        
        expect(result.sorted[0].id).toBe('B');
        expect(result.sorted[1].id).toBe('A');
        expect(result.sorted[2].id).toBe('C');
        expect(result.sorted[1].amount).not.toBe(200);  //  !
    });


});