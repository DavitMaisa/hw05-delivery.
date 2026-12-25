// delivery.js - Calculates delivery fee and prints the final order summary.
// Rules: Delivery is free for members or orders of 50 GEL and above.
// Otherwise, the delivery fee is 3 GEL plus 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const feePerKm = 0.5;
const calculatedFee = baseFee + distanceKm * feePerKm;

// decision
let deliveryFee;
let statusMessage;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  statusMessage = "Delivery is free";
} else {
  deliveryFee = calculatedFee;
  statusMessage = `Delivery fee is ${deliveryFee} GEL`;
}

const finalTotal = orderTotal + deliveryFee;

// result
console.log(`${statusMessage}. 
    Order: ${orderTotal} GEL, 
    Final total: ${finalTotal} GEL.`);