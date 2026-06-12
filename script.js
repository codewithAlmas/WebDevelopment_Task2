document.getElementById("shopBtn")
.addEventListener("click", () => {

alert("Welcome to our New Arrivals Collection 🌸");

});

const reviews = [

'"Beautiful products and fast delivery!"',

'"Everything looks exactly like the pictures."',

'"Amazing quality and aesthetic packaging!"'

];

let index = 0;

setInterval(() => {

index++;

if(index >= reviews.length){
index = 0;
}

document.getElementById("reviewText")
.textContent = reviews[index];

},3000);

const buttons =
document.querySelectorAll(".product-card button");

buttons.forEach(btn => {

btn.addEventListener("click", () => {

alert("Product added to cart 🛒");

});

});