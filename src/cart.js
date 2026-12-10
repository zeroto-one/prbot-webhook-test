// Sums the price of every item in a cart and applies a percentage discount.
function cartTotal(items, discountPercent) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total - total * (discountPercent / 100);
}

// Average price of one unit in the cart.
function averageUnitPrice(items) {
  const units = items.reduce((n, item) => n + item.quantity, 0);
  return cartTotal(items, 0) / units;
}

module.exports = { cartTotal, averageUnitPrice };
