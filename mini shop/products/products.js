const navBar = document.querySelector('.nav-bar')
const header = document.querySelector('header')
const category = document.querySelector('.category')
const categoryContainer = document.querySelector('.category-container')



let lastScrolly = window.scrollY
let originalHeight = navBar.offsetHeight

window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrolly && categoryContainer.style.display !== 'flex') {
        navBar.style.height = '0px'
        header.style.boxShadow = '0px 1px 1px rgba(0, 0, 0, 0.2)'
    } else {
        navBar.style.height = `${originalHeight}px`
    }

    lastScrolly = window.scrollY
})


category.addEventListener('mouseover', () => {
    category.style.backgroundColor = '#2563EB'
    category.style.color = 'white'
    categoryContainer.style.display = 'flex'
})

category.addEventListener('mouseout', () => {
    category.style.backgroundColor = 'white'
    category.style.color = 'black'
    categoryContainer.style.display = 'none'
})


const productContainer = document.querySelector('.container')

async function getData() {
    const res = await fetch('../data.json')
    return await res.json()
}

async function loadProducts() {
    const params = new URLSearchParams(window.location.search)
    const id = params.get('id')

    const products = await getData()
    const product = products.find(p => p.id == id)

    productContainer.innerHTML = `
    <img src=".${product.img}" alt="">
    <p id="name">${product.name}</p>

    <div class="deatails">

                <span id="score"><i class="fa-solid fa-star"></i> ${product.score}</span>
           
            <div class="colors-container">

                <div class="colors-name">
                    <span id="color">رنگ: نارنجی</span>
                    <span id="color-show"></span>
                </div>

                <div class="colors">
                    <div class="color active"><span></span></div>
                    <div class="color"><span></span></div>
                    <div class="color"><span></span></div>
                </div>

            </div>

            <div class="price-container">
                <button id="add-btn">افزودن به سبد خرید</button>
                <div></div>

                <div class="price">${product.off > 0 ? `
                    <span id="org-price">${product.price.toLocaleString()}</span>
                    <span id="off">${product.off}%</span>
                    <span id="off-price">${(product.price - ((product.price * product.off) / 100)).toLocaleString()}</span>
                    `: `
                    <span id="off-price">${product.price.toLocaleString()}</span>
                    `}
                    
                </div>

            </div>
    
    </div>

                <div class="review">
                     <span>بررسی تخصصی</span>
                     <p>${product.review}...</p>
                 </div>
    `

    loadColors()
    cartsUpdate(product)
}

loadProducts()

const threeColors = ['نارنجی', 'آبی تیره', 'مشکی']

function loadColors() {

    const colors = document.querySelectorAll('.color')
    colors.forEach((color, index) => {
        color.addEventListener('click', () => {
            const spanColor = getComputedStyle(color.querySelector('span')).backgroundColor
            switch (index) {
                case 0:
                    document.getElementById('color').textContent = `رنگ: ${threeColors[0]}`
                    break;
                case 1:
                    document.getElementById('color').textContent = `رنگ: ${threeColors[1]}`
                    break;
                case 2:
                    document.getElementById('color').textContent = `رنگ: ${threeColors[2]}`
                    break;
            }
            document.getElementById('color-show').style.backgroundColor = spanColor

            colors.forEach(color => {
                color.classList.remove('active')
            })
            color.classList.add('active')
        })
    })
}


const basketCarts = document.querySelector('.basket-carts')

basketCarts.addEventListener('mouseover', () => {
    const orders = JSON.parse(localStorage.getItem('orders')) || []
    if (orders.length > 0) {
        document.querySelector('.cart-container').style.display = 'block'
    }

})

basketCarts.addEventListener('mouseout', () => {
    document.querySelector('.cart-container').style.display = 'none'
})







const carts = document.querySelector('.carts')

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || []

    carts.innerHTML = ''

    orders.forEach(order => {
        carts.innerHTML += `
        <div class="cart" data-id="${order.id}">
                            <div class="img-name">
                                <img src=".${order.img}" alt="">
                                <p>${order.name}</p>
                            </div>

                            <div class="price-number">
                                <div class="number">
                                    <i class="fa-solid fa-plus"></i>
                                    <span id="number">${order.count}</span>
                                    ${order.count > 1 ? `<i class="fa-solid fa-minus"></i>` : `<i class="fa-solid fa-trash"></i>`}
                                    

                                </div>


                                ${order.off > 0 ? `                                <div class="cart-price-off">
                                <span id="cart-off">${((order.price * order.off / 100) * order.count).toLocaleString()}تخفیف</span>
                                <span id="cart-price">${((order.price * order.count) - (order.price * order.off / 100)).toLocaleString()}</span>
                                </div>`: `<span id="cart-price">${(order.price * order.count).toLocaleString()}</span>`}
                            </div>
                        </div>
        `

    })
    const total = Array.from(orders).reduce((total, num) => total + num.price * num.count, 0)
    document.getElementById('total').textContent = `${total.toLocaleString()}`

    const productCount = Array.from(orders).reduce((total, count) => total + count.count, 0)
    document.querySelector('#product-count').textContent = `${productCount}کالا`
    document.querySelector('#carts-count').textContent = `${productCount}`

    const allCarts = document.querySelectorAll('.cart')

    allCarts.forEach(num => {
        num.querySelector('.fa-plus').addEventListener('click', () => {

            let orders = JSON.parse(localStorage.getItem('orders')) || []
            const order = Array.from(orders).find(order => order.id == num.dataset.id)

            let count = Number(order.count)
            count++
            order.count = count
            localStorage.setItem('orders', JSON.stringify(orders))
            num.querySelector('#number').textContent = count

            loadOrders()

        })
    })


    allCarts.forEach(num => {
        if (num.querySelector('.fa-minus')) {
            num.querySelector('.fa-minus').addEventListener('click', () => {
                let orders = JSON.parse(localStorage.getItem('orders')) || []
                const order = Array.from(orders).find(order => order.id == num.dataset.id)

                let count = Number(order.count)
                count--
                order.count = count
                localStorage.setItem('orders', JSON.stringify(orders))
                num.querySelector('#number').textContent = count

                loadOrders()
            })
        }
    })


    allCarts.forEach(num => {
        if (num.querySelector('.fa-trash')) {
            num.querySelector('.fa-trash').addEventListener('click', () => {

                let orders = JSON.parse(localStorage.getItem('orders')) || []
                orders = Array.from(orders).filter(order => order.id != num.dataset.id)
                localStorage.setItem('orders', JSON.stringify(orders))
                num.remove()
                if (orders.length === 0) {
                    document.querySelector('.cart-container').style.display = 'none'
                }
                loadOrders()
            })
        }
    })



}



loadOrders()






function cartsUpdate(product) {


    const addBtn = document.getElementById('add-btn')


    addBtn.addEventListener('click', () => {
        let orders = JSON.parse(localStorage.getItem('orders')) || []



        const order = Array.from(orders).find(order => order.id == product.id)

        if (order) {

            alert('این کالا قبلا در سبد خرید شما اضافه شده')
        } else {
            const updateProduct = {
                ...product,
                count: 1
            }
            orders.push(updateProduct)
            alert('کالا به سبد اضافه شد')
        }


        localStorage.setItem('orders', JSON.stringify(orders))

        loadOrders()
    })

}
