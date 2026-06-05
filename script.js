let product = [];
//let title = document.getElementById("title").innerText; 
function addItem(buttonElement) {
  let card = buttonElement.parentElement;
  let price = card.querySelector(".price").innerText;
  let productPrice = Number(price);
  product.push(productPrice);
  let subtotal = product.reduce(
    (accumulator, currentValue) => accumulator + currentValue, 0);
  console.log("card Item: ", product);
  console.log("total: ", subtotal);
  document.getElementById("final_price").innerHTML = "Total price is: " + subtotal;
}



