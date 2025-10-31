
const animals = [
    {name: "Корова", price: 500, img: "images/cow.jpg"},
    {name: "Овца", price: 200, img: "images/sheep.jpg"},
    {name: "Свинья", price: 300, img: "images/pig.jpg"},
    {name: "Курица", price: 50, img: "images/chicken.jpg"}
];


let cart = [];
let cartCount = 0;
let cartTotal = 0;


const catalog = document.getElementById('catalog');

animals.forEach((animal, index) => {
    const card = document.createElement('div');
    card.className = 'animal-card';
    card.innerHTML = `
        <img src="${animal.img}" alt="${animal.name}" style="width:150px;height:100px;border-radius:8px;">
        <h3>${animal.name}</h3>
        <p>Цена: $${animal.price}</p>
        <button class="buy" onclick="addToCart(${index})">Купить</button>
    `;
    catalog.appendChild(card);
});


function addToCart(index) {
    cart.push(animals[index]);
    cartCount++;
    cartTotal += animals[index].price;
    document.getElementById('cart-count').innerText = cartCount;
    document.getElementById('cart-total').innerText = cartTotal;
    alert(`${animals[index].name} добавлен(а) в корзину!`);
}


function showCart() {
    const modal = document.getElementById('cartModal');
    const itemsList = document.getElementById('cart-items');
    itemsList.innerHTML = '';

    cart.forEach((item, i) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <img src="${item.img}" alt="${item.name}" style="width:50px;height:30px;border-radius:5px;"> 
            ${item.name} - $${item.price} 
            <button onclick="removeFromCart(${i})" style="margin-left:10px;">Удалить</button>
        `;
        itemsList.appendChild(li);
    });

    document.getElementById('cart-total-modal').innerText = cartTotal;
    modal.style.display = "block";
}


function closeCart() {
    document.getElementById('cartModal').style.display = "none";
}


window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}


function removeFromCart(index) {
    cartTotal -= cart[index].price;
    cart.splice(index, 1);
    cartCount = cart.length;
    document.getElementById('cart-count').innerText = cartCount;
    document.getElementById('cart-total').innerText = cartTotal;
    showCart(); 
}
