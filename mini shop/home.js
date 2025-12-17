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




const slides = document.querySelector('.slides')
const slider = document.querySelector('.slider')
const arrowBtns = document.querySelectorAll('.slider button')
const firstImgWidth = slides.querySelector('.slide').offsetWidth
const buttons = document.querySelectorAll('.buttons span')

const slidesChildrens = [...slides.children]

let imgPerview = Math.round(slides.offsetWidth / firstImgWidth)




window.addEventListener('DOMContentLoaded', () => {

    slidesChildrens.slice(-imgPerview).reverse().forEach(img => {
        slides.insertAdjacentHTML('afterbegin', img.outerHTML)

    })

    slidesChildrens.slice(0, imgPerview).forEach(img => {
        slides.insertAdjacentHTML('beforeend', img.outerHTML)

    })

})

window.addEventListener("load", () => {
    slides.classList.add('dragging')
    slides.scrollLeft = -firstImgWidth
    slides.classList.remove('dragging')


});


function switchBtn() {
    switch (Math.floor(slides.scrollLeft)) {
        case -firstImgWidth:
            buttons.forEach(btn => btn.classList.remove('active'))
            document.getElementById('1').classList.add('active')
            break;
        case -(2 * firstImgWidth):
            buttons.forEach(btn => btn.classList.remove('active'))
            document.getElementById('2').classList.add('active')
            break;
        case -(3 * firstImgWidth):
            buttons.forEach(btn => btn.classList.remove('active'))
            document.getElementById('3').classList.add('active')
            break;

        case -(4 * firstImgWidth):
            buttons.forEach(btn => btn.classList.remove('active'))
            document.getElementById('4').classList.add('active')
            break;

    }
}


let isDraggingGlobal = false



let isDragging = false, startX, startScrollLeft, timeoutId

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(btn => btn.classList.remove('active'))
        btn.classList.add('active')
        clearInterval(timeoutId)
        switch (btn.id) {
            case '1':
                slides.scrollLeft = -firstImgWidth
                break;
            case '2':
                slides.scrollLeft = -(2 * firstImgWidth)
                break;
            case '3':
                slides.scrollLeft = -(3 * firstImgWidth)
                break;
            case '4':
                slides.scrollLeft = -(4 * firstImgWidth)
                break;

        }
        autoPlay()
    })
})

arrowBtns.forEach(btn => {

    btn.addEventListener('click', () => {

        clearInterval(timeoutId)
        slides.scrollLeft += btn.id === 'left' ? - firstImgWidth : firstImgWidth



        autoPlay()

        arrowBtns.forEach(btn => {
            btn.disabled = true
            setTimeout(() => {
                btn.disabled = false
            }, 700);
        })

    })

});



const dragStart = (e) => {
    arrowBtns.forEach(btn => btn.disabled = true)
    clearInterval(timeoutId)
    isDragging = true
    slides.classList.add('dragging')
    startX = e.pageX
    startScrollLeft = slides.scrollLeft
}

const dragStop = () => {
    if (!isDragging) return

    arrowBtns.forEach(btn => btn.disabled = false)
    if (isDragging) autoPlay()
    isDragging = false
    slides.classList.remove('dragging')

    const nearestSlide = Math.round(slides.scrollLeft / firstImgWidth) * firstImgWidth

    slides.scrollLeft = nearestSlide

    slides.scrollTo({
        left: nearestSlide,
        behavior: "smooth"
    })


}

const dragging = (e) => {
    if (!isDragging) return
    slides.scrollLeft = startScrollLeft - (e.pageX - startX)
}

const autoPlay = () => {

    timeoutId = setInterval(() => {
        arrowBtns.forEach(btn => btn.disabled = true)


        slides.scrollLeft += -firstImgWidth




        setTimeout(() => {
            arrowBtns.forEach(btn => btn.disabled = false)
        }, 700);
    }, 5000)

}
autoPlay()

const infiniteScroll = () => {


    switchBtn()


    if (slides.scrollLeft === 0) {

        slides.classList.add('dragging')

        slides.scrollLeft = -(slides.scrollWidth - (2 * slides.offsetWidth))

        slides.classList.remove('dragging')


    } else if (slides.scrollLeft === -(slides.scrollWidth - slides.offsetWidth)) {

        slides.classList.add('dragging')

        slides.scrollLeft = -slides.offsetWidth

        slides.classList.remove('dragging')

    }



}

slides.addEventListener('scroll', infiniteScroll)
slides.addEventListener('mousemove', dragging)
slides.addEventListener('mousedown', dragStart)
document.addEventListener('mouseup', dragStop)

slider.addEventListener('mouseout', () => {
    arrowBtns.forEach(btn => btn.classList.remove('btnshow'))
})
slider.addEventListener('mouseover', () => {
    arrowBtns.forEach(btn => btn.classList.add('btnshow'))
})





const amazingSlides = document.querySelector('.amazing-slides')
const amazingbtns = document.querySelectorAll('.amazing-slider button')
const firstCardWidth = 170


let isAmazingDragging = false, amazingStartX, amazingStartScrollLeft

amazingbtns.forEach(btn => {
    btn.addEventListener('click', () => {
        amazingSlides.scrollLeft += btn.id === 'amazing-left' ? -firstCardWidth : firstCardWidth


    })
})

const amazingDraggStart = (e) => {
    isAmazingDragging = true
    amazingSlides.classList.add('amazing-dragging')
    amazingStartX = e.pageX
    amazingStartScrollLeft = amazingSlides.scrollLeft
    isDraggingGlobal = false
}



const amazingDraggStop = () => {
    isAmazingDragging = false
    amazingSlides.classList.remove('amazing-dragging')
    setTimeout(() => {
        isDraggingGlobal = false
    }, 50);
}

const amazingDragging = (e) => {
    if (!isAmazingDragging) return
    amazingSlides.scrollLeft = amazingStartScrollLeft - (e.pageX - amazingStartX)
    isDraggingGlobal = true
}

const amazingInfinitieScroll = () => {

    if (amazingSlides.scrollLeft === 0) {
        document.getElementById('amazing-right').style.display = 'none'
    } else {
        document.getElementById('amazing-right').style.display = 'block'
    }

    if (amazingSlides.scrollLeft <= -(amazingSlides.scrollWidth - amazingSlides.offsetWidth) + 30 && amazingSlides.children.length > 11) {
        document.getElementById('amazing-left').style.display = 'none'

    } else {
        document.getElementById('amazing-left').style.display = 'block'

    }

}


amazingInfinitieScroll()

amazingSlides.addEventListener('mousemove', amazingDragging)
amazingSlides.addEventListener('mousedown', amazingDraggStart)
document.addEventListener('mouseup', amazingDraggStop)
amazingSlides.addEventListener('scroll', amazingInfinitieScroll)







const topSellSlides = document.querySelector('.top-sell-slides')
const topSellbtns = document.querySelectorAll('.top-sell-slider button')


let istopSellDragging = false, topSellStartX, topSellStartScrollLeft

topSellbtns.forEach(btn => {
    btn.addEventListener('click', () => {
        topSellSlides.scrollLeft += btn.id === 'top-sell-left' ? -firstCardWidth : firstCardWidth


    })
})

const topSellDraggStart = (e) => {
    istopSellDragging = true
    topSellSlides.classList.add('top-sell-dragging')
    topSellStartX = e.pageX
    topSellStartScrollLeft = topSellSlides.scrollLeft
    isDraggingGlobal = false
}

const topSellDraggStop = () => {
    istopSellDragging = false
    topSellSlides.classList.remove('top-sell-dragging')
    setTimeout(() => {
        isDraggingGlobal = false
    }, 50);
}

const topSellDragging = (e) => {
    if (!istopSellDragging) return
    topSellSlides.scrollLeft = topSellStartScrollLeft - (e.pageX - topSellStartX)
    isDraggingGlobal = true
}

const topSellInfinitieScroll = () => {

    if (topSellSlides.scrollLeft === 0) {
        document.getElementById('top-sell-right').style.display = 'none'
    } else {
        document.getElementById('top-sell-right').style.display = 'block'
    }

    if (topSellSlides.scrollLeft <= -(topSellSlides.scrollWidth - topSellSlides.offsetWidth) + 30 && topSellSlides.children.length > 11) {
        document.getElementById('top-sell-left').style.display = 'none'

    } else {
        document.getElementById('top-sell-left').style.display = 'block'

    }

}


topSellInfinitieScroll()

topSellSlides.addEventListener('mousemove', topSellDragging)
topSellSlides.addEventListener('mousedown', topSellDraggStart)
document.addEventListener('mouseup', topSellDraggStop)
topSellSlides.addEventListener('scroll', topSellInfinitieScroll)



const productsContainer = document.querySelector('.products-container')



async function getData() {
    const res = await fetch('data.json')
    return await res.json()
}

async function setProducts() {
    const products = await getData()

    products.forEach(product => {

        productsContainer.innerHTML += `<div class="products" onclick="goToDetail(${product.id})">
            <img src="${product.img}" alt="img">
            <p>${product.name.length > 90 ? product.name.slice(0, 90) + '...' : product.name}</p>
            <div class="deatails">
                <div>
                    <i class="fa-solid fa-truck-fast"></i>
                    <span id="send"> ارسال سریع موبایلینو</span>
                </div>
                <span id="score">${product.score} <i class="fa-solid fa-star"></i></span>
            </div>
            <div class="price">
            ${product.off > 0 ? `
                <span class="off">${product.off}%</span>
                   <span>${(product.price - ((product.price * product.off) / 100)).toLocaleString()}</span>
            </div>
            <span class="org-price">${product.price.toLocaleString()}</span>
            `: `    <span>${product.price.toLocaleString()}</span>
            </div>`}
                
             
        </div>`


        if (productsContainer.children.length === 13) {
            productsContainer.innerHTML += `<div class="call-to-action-p2">
            <img src="./images/callp1.webp" alt="">
            <img src="./images/callp2.webp" alt="">
        </div>`
        }

    })

}
setProducts()

async function setAmazingProducts() {
    const products = await getData()

    const amazingProducts = products.filter(product => product.off > 0)
    amazingProducts.forEach(amazproduct => {
        amazingSlides.innerHTML += ` <div class="amazing-slide" data-id="${amazproduct.id}">
                <img src="${amazproduct.img}" alt="" draggable="false">
                <p>${amazproduct.name.length > 40 ? amazproduct.name.slice(0, 40) + '...' : amazproduct.name}</p>
                <div class="price">
                    <span class="off">${amazproduct.off}%</span>
                    <span id="off-price">${(amazproduct.price - ((amazproduct.price * amazproduct.off) / 100)).toLocaleString()}</span>

                </div>
                <span class="org-price">${amazproduct.price.toLocaleString()}</span>
            </div>`
    })

}

amazingSlides.addEventListener('click', (e) => {
    const amazingproduct = e.target.closest('.amazing-slide')
    if (!amazingproduct) return

    if (isDraggingGlobal) {
        e.preventDefault()
        return
    }

    const id = amazingproduct.getAttribute('data-id')
    goToDetail(id)
})
setAmazingProducts()


async function setTopSellProducts() {
    const products = await getData()

    const topSellProducts = products.filter(product => product.score > 4.4)

    topSellProducts.forEach(topProduct => {
        topSellSlides.innerHTML += `  <div class="top-sell-slide" data-id="${topProduct.id}">
                <img src="${topProduct.img}" alt="" draggable="false">
                <p>${topProduct.name.length > 40 ? topProduct.name.slice(0, 40) + '...' : topProduct.name}</p>
                <div class="price">
                ${topProduct.off > 0 ? `
                <span class="off">${topProduct.off}%</span>
                   <span class="top-sell-orgp">${(topProduct.price - ((topProduct.price * topProduct.off) / 100)).toLocaleString()}</span>
            </div>
            <span class="org-price">${topProduct.price.toLocaleString()}</span>
            `: `    <span class="top-sell-orgp">${topProduct.price.toLocaleString()}</span>
            </div>`}
            </div>`
    })

}

topSellSlides.addEventListener('click', (e) => {
    const topSellproduct = e.target.closest('.top-sell-slide')
    if (!topSellproduct) return

    if (isDraggingGlobal) {
        e.preventDefault()
        return
    }

    const id = topSellproduct.getAttribute('data-id')
    goToDetail(id)
})
setTopSellProducts()


function goToDetail(id) {
    window.location.href = `./products/products.html?id=${id}`
}







const basketCarts = document.querySelector('.basket-carts')

basketCarts.addEventListener('mouseover', () => {
    const orders = JSON.parse(localStorage.getItem('orders'))||[]
    if (orders.length > 0) {
        document.querySelector('.cart-container').style.display = 'block'
    }
})

basketCarts.addEventListener('mouseout', () => {
    document.querySelector('.cart-container').style.display = 'none'
})









const carts = document.querySelector('.carts')

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders'))||[]

    carts.innerHTML = ''

    orders.forEach(order => {
        carts.innerHTML += `
        <div class="cart" data-id="${order.id}">
                            <div class="img-name">
                                <img src="${order.img}" alt="">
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

            let orders = JSON.parse(localStorage.getItem('orders'))||[]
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
                let orders = JSON.parse(localStorage.getItem('orders'))||[]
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

                let orders = JSON.parse(localStorage.getItem('orders'))||[]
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

    let orders = JSON.parse(localStorage.getItem('orders'))||[]
    const addBtn = document.getElementById('add-btn')
    const updateProduct = {
        ...product,
        count: 1
    }

    addBtn.addEventListener('click', () => {
        orders.push(updateProduct)
        localStorage.setItem('orders', JSON.stringify(orders))

        loadOrders()
    })

}