let cart = [];

function addToCart(product){
  cart.push(product);
  alert(product + " Added To Your Cart");
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart(){
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  let box = document.getElementById("cartBox");
  if(box){
    box.innerHTML = cart.length ? cart.join("<br>") : "السلة فاضية";
  }
}

function checkout(){
  let msg = "مرحباً، بدي أطلب:%0A" + cart.join("%0A");
  let phone = "962797021617"; // 👈 حطي رقمك الحقيقي هون
  window.open("https://wa.me/96277021617?text=" + msg, "_blank");
}