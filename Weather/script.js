const weatherApp = document.querySelector('.weather-app')
const searchBtn = document.querySelector('.search-box button')
const weatherC = document.querySelector('.weather-c')
const weatherInfo = document.querySelector('.weather-info')
const weatherHumidity = document.querySelector('.humidity span')
const weatherWind = document.querySelector('.wind span')
const weatherBox = document.querySelector('.weather-details')
const weatherDetails = document.querySelector('.weather-box')
const searchInput = document.querySelector('.search-box input')
const eror404 = document.querySelector('.eror404')
const weatherBoxImg = document.querySelector('.weather-box img')
const apiKey = '19a44228758599b76fa28e4b1fee520b'


async function getWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`

    const response = await fetch(apiUrl)

    if (!response.ok) {
        getError()
    }
    return await response.json()
}

async function showWeather() {

    const city = searchInput.value

    if (city) {
        try {
            const weatherData = await getWeatherData(city)
            displayWeatherInfo(weatherData)
        } catch (error) {
            getError()
        }

    } else {
        alert('it could,nt be empty')
    }

}

function displayWeatherInfo(data) {

    const { wind: { speed },
        main: { temp, humidity },
        weather: [{ description, id }] } = data

    weatherC.textContent = `${(temp - 273.15).toFixed(1)}℃`
    weatherInfo.textContent = description
    weatherHumidity.textContent = `${humidity}%`
    weatherWind.textContent = `${speed}km/h`
    weatherBoxImg.src = getWeatherEmoji(id)

    if (getComputedStyle(weatherApp).height !== '455px') {
        weatherApp.classList.remove('false')
        weatherApp.classList.add('true')
    }

    eror404.style.display = 'none'
    eror404.classList.remove('actives')

    weatherBox.style.display = 'flex'
    weatherDetails.style.display = 'flex'

    setTimeout(() => {
        weatherBox.classList.add('actives')
        weatherDetails.classList.add('actives')
    }, 400)

}

function getWeatherEmoji(weatherId) {

    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return 'images/31.png'
        case (weatherId >= 300 && weatherId < 400):
            return 'images/32.png'
        case (weatherId >= 500 && weatherId < 600):
            return 'images/33.png'
        case (weatherId >= 600 && weatherId < 700):
            return 'images/34.png'
        case (weatherId >= 700 && weatherId < 800):
            return 'images/35.png'
        case (weatherId === 800):
            return 'images/36.png'
        case (weatherId >= 801 && weatherId < 810):
            return 'images/37.png'
        default:
            return 'images/38.png'

    }

}

function getError() {

    if (getComputedStyle(weatherApp).height !== '320px') {
        weatherApp.classList.remove('true')
        weatherApp.classList.add('false')
    }

    weatherBox.style.display = 'none'
    weatherDetails.style.display = 'none'
    weatherBox.classList.remove('actives')
    weatherDetails.classList.remove('actives')

    eror404.style.display = 'flex'

    setTimeout(() => {
        eror404.classList.add('actives')
    }, 400)
}


searchBtn.addEventListener('click', () => {
    showWeather()
})

window.addEventListener('keyup', (e) => {
    if (e.key==='Enter') {
        showWeather()
    }
})