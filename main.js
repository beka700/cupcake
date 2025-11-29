let pro = document.querySelector('.pro')
let cartIcon = document.querySelector('.cart-icon-container')
let cartModal = document.querySelector('#cartModal')
let closeCart = document.querySelector('#closeCart')
let cartItems = document.querySelector('#cartItems')
let cartTotal = document.querySelector('#cartTotal')
let cartCount = document.querySelector('.cart-count')

function creatMenu(eren, index) {
    return `
    <div class="pro-card">
        <img src="${eren.img}" class="pro-img" />
        <h1 class="pro-text">${eren.title}</h1>
        <p class="pro-title">${eren.p}</p>
        <span class="pro-price">${eren.price} ₽/шт.</span>
        <button class="pro-btn" data-id='${eren.index}' onclick="addToCart(${eren.id})">В корзину</button>
    </div>
    `
}

function menuLee(menu) {
    let items = []
    menu.map((el, index) => {
        items.push(creatMenu(el, index))
    })
    pro.innerHTML = items.join('')
}
menuLee(menucandy)

let cart = JSON.parse(localStorage.getItem('cart')) || []

function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart))
}

function addToCart(productId) {
    let product = menucandy.find(item => item.id === productId)
    let existingItem = cart.find(item => item.id === productId)
    
    if (existingItem) {
        existingItem.quantity += 1
        existingItem.total = existingItem.quantity * existingItem.price
    } else {
        cart.push({
            ...product,
            quantity: 1,
            total: product.price
        })
    }
    
    saveCartToLocalStorage() 
    updateCart()
    showCartNotification()
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId)
    saveCartToLocalStorage() 
    updateCart()
}

function updateQuantity(productId, change) {
    let item = cart.find(item => item.id === productId)
    if (item) {
        item.quantity += change
        if (item.quantity <= 0) {
            removeFromCart(productId)
        } else {
            item.total = item.quantity * item.price
            saveCartToLocalStorage() 
            updateCart()
        }
    }
}

function updateCart() {
    let totalCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    cartCount.textContent = totalCount
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Корзина пуста</div>'
        cartTotal.innerHTML = '<div class="cart-total">Итого: 0 ₽</div>'
        return
    }
    
    let cartHTML = ''
    let totalPrice = 0
    
    cart.forEach(item => {
        totalPrice += item.total
        cartHTML += `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.title}</div>
                <div class="cart-item-price">${item.price} ₽/шт.</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Удалить</button>
            </div>
        </div>
        `
    })
    
    cartItems.innerHTML = cartHTML
    cartTotal.innerHTML = `<div class="cart-total">Итого: ${totalPrice} ₽</div>`
}

function showCartNotification() {
    cartCount.style.transform = 'scale(1.3)'
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)'
    }, 300)
}

let fon = document.querySelector(".fon")
cartIcon.addEventListener('click', () => {
    cartModal.style.display = 'block'
    fon.style.display = 'block'
})

closeCart.addEventListener('click', () => {
    cartModal.style.display = 'none'
    fon.style.display = 'none'
})

window.addEventListener('click', (event) => {
    if (event.target === cartModal){
        cartModal.style.display = 'none'
    }
})

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста!')
        return
    }
    
    let orderDetails = cart.map(item => 
        `${item.title} x${item.quantity} - ${item.total}₽`
    ).join('\n')
    
    let total = cart.reduce((sum, item) => sum + item.total, 0)
    let message = `Заказ:\n${orderDetails}\n\nИтого: ${total}₽`
    
    cart = []
    localStorage.removeItem('cart') 
    updateCart()
    cartModal.style.display = 'none'
    fon.style.display = 'none'
    
    alert('Заказ оформлен!' + message)
}

document.querySelector('.cartbtn').addEventListener('click', checkout)

updateCart()

document.querySelector('.secbtn').addEventListener('click', function(){
    let catalog = document.querySelector('.pro');
    if (catalog){
        catalog.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        })
    }
})