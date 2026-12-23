// delivery.js - calculates delivery fee based on order total, distance, and membership.
// Rules: free for members or orders >= 50; otherwise 3 + 0.5 per km.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const deliveryFee = isMember || orderTotal >= 50 ? 0 : baseFee + distanceKm * perKmFee;

// decision
const status = deliveryFee === 0 ? "free delivery" : "paid delivery";

// result
const totalToPay = orderTotal + deliveryFee;
console.log(
  `Order: ${orderTotal} GEL | Distance: ${distanceKm} km | Member: ${isMember} | ${status} (${deliveryFee} GEL) | Total: ${totalToPay} GEL`
);