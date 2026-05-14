const API = "http://localhost:5000/api/products";

async function loadProducts(){

    const res = await fetch(API);

    const products = await res.json();

    const container = document.getElementById("products");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `
        
        <div class="card">

            <img src="${product.image}" />

            <h3>${product.name}</h3>

            <p>₹${product.price}</p>

            <button onclick="viewProduct(${product.id})">
                View Product
            </button>

            <button onclick="addToCart(${product.id})">
                Add To Cart
            </button>

        </div>
        `;
    });
}

function viewProduct(id){

    window.location.href =
        `product.html?id=${id}`;
}

function addToCart(id){

    let cart = JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    cart.push(id);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added To Cart");
}

loadProducts();