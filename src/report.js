// Average order value for a report.
function averageOrder(orders) {
  let sum = 0;
  for (let i = 0; i < orders.length; i++) sum += orders[i].total;
  // average over every order
  return sum / orders.length;
}

module.exports = { averageOrder };