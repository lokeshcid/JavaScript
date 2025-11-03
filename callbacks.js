function preparingZomatoOrder() {
  console.log("The Zomato order is getting prepared");
  setTimeout(() => console.log("The Zomato Order is prepared"), 2000);
}
function preparingBlinkitOrder() {
  console.log("The Blinkit order is getting prepared");
  setTimeout(() => {
    console.log("The Blinkit Order is prepared");
  }, 2000);
}
function placeOrder(callBack) {
  console.log("Payment is getting processed");
  setTimeout(() => {
    console.log("Payment is successful");
    callBack();
  }, 2000);
}

placeOrder(preparingZomatoOrder);
console.log("--------------------------------------------------");
placeOrder(preparingBlinkitOrder);
