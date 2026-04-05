// elements
let products = document.getElementById("products");
let cartDiv = document.getElementById("cart");
let total = document.getElementById("total");
let order = document.getElementById("order");

// food data (objects)
let foods = [
  {id:1, name:"Burger", price:100},
  {id:2, name:"Pizza", price:200},
  {id:3, name:"Fries", price:100},
  {id:4, name:"Sandwich", price:200},
  {id:5, name:"Shawarma", price:100}
];

// load cart from storage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// show products
products.innerHTML = foods.map(f => `
  <div class="item">
    ${f.name} - Rs ${f.price}
    <input type="number" id="q${f.id}" value="1" min="1">
    <button onclick="add(${f.id})">Add</button>
  </div>
`).join("");

// add to cart
function add(id){
  let f = foods.find(x => x.id == id);
  let q = +document.getElementById("q"+id).value || 1;

  let existing = cart.find(x => x.id == id);

  if (existing) {
    existing.quantity += q;
  } else {
    cart.push({ ...f, quantity: q });
  }

  update(); // 🔥 direct UI update
}

// delete item
function del(id){
  cart = cart.filter(x => x.id != id);
  update();
}

// update UI + storage
function update(){
  localStorage.setItem("cart", JSON.stringify(cart));

  let t = 0;

  cartDiv.innerHTML = cart.map(i => {
    t += i.price * i.quantity;

    return `
      <div class="item">
        ${i.name} (${i.quantity}) - Rs ${i.price * i.quantity}
        <button class="delete" onclick="del(${i.id})">Delete</button>
      </div>
    `;
  }).join("");

  total.innerText = t;
}

// buy now (UI me show)
function buyNow(){
  let t = 0;

  order.innerHTML = cart.map(i => {
    t += i.price * i.quantity;
    return `<p>${i.name} x${i.quantity}</p>`;
  }).join("") + `<h3>Total: Rs ${t}</h3>`;
}

// first load
update();