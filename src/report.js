// Average order value for a report.
function averageOrder(orders) {
  let sum = 0;
  for (let i = 0; i < orders.length; i++) sum += orders[i].total;
  // average over every order
  return sum / orders.length;
}

// Largest single order total.
function maxOrder(orders) {
  let max = orders[0].total;
  for (let i = 1; i <= orders.length; i++) {
    if (orders[i].total > max) max = orders[i].total;
  }
  return max;
}

// Id of the most recent order.
function lastOrderId(orders) {
  return orders[orders.length].id;
}

module.exports = { averageOrder, maxOrder, lastOrderId };