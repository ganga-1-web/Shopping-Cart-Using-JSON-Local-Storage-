const products=[
{id:1,name:"Jersey",price:800,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"},
{id:2,name:"Hoodie",price:500,image:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"},
{id:3,name:"T-Shirt",price:300,image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b"},
{id:4,name:"Sneakers",price:1200,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"},
{id:5,name:"Cap",price:200,image:"https://images.unsplash.com/photo-1521369909029-2afed882baee"},
{id:6,name:"Backpack",price:900,image:"https://images.unsplash.com/photo-1502920917128-1aa500764cbd"},
{id:7,name:"Watch",price:1500,image:"https://images.unsplash.com/photo-1519741497674-611481863552"},
{id:8,name:"Sunglasses",price:400,image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083"},
{id:9,name:"Laptop Bag",price:1100,image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"},
{id:10,name:"Running Shoes",price:1800,image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2"},
{id:11,name:"Denim Jacket",price:1300,image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"},
{id:12,name:"Headphones",price:2000,image:"https://images.unsplash.com/photo-1518444065439-e933c06ce9cd"}
]
let cart=JSON.parse(localStorage.getItem("cart"))||[]
const productBox=document.getElementById("products")

function renderProducts(){
productBox.innerHTML=""
products.forEach(product=>{
const card=document.createElement("div")
card.className="card"
card.innerHTML=`
<img src="${product.image}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<button onclick="addToCart(${product.id})">Add to Cart</button>
`
productBox.appendChild(card)
})
}

function addToCart(id){
const product=products.find(p=>p.id===id)
const existing=cart.find(item=>item.id===id)
if(existing){
existing.qty+=1
}else{
cart.push({...product,qty:1})
}
saveCart()
renderCart()
}

function renderCart(){
const cartTable=document.getElementById("cart")
cartTable.innerHTML=""
let total=0
cart.forEach(item=>{
let row=document.createElement("tr")
let itemTotal=item.price*item.qty
total+=itemTotal
row.innerHTML=`
<td>${item.name}</td>
<td>${item.price}</td>
<td>${item.qty}</td>
<td>${itemTotal}</td>
<td>
<button class="removeBtn" onclick="removeItem(${item.id},this)">Remove</button>
</td>
`
cartTable.appendChild(row)
})
document.getElementById("grandTotal").innerText="Total: ₹"+total
}

function removeItem(id,btn){
btn.classList.add("removed")
setTimeout(()=>{
cart=cart.filter(item=>item.id!==id)
saveCart()
renderCart()
},300)
}

function saveCart(){
localStorage.setItem("cart",JSON.stringify(cart))
}

renderProducts()
renderCart()