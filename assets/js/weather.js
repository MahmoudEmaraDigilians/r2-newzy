function getWeather(){
    var temp = "17"
    var city = "Alex"
    var iconUrl = 'https://cdn-icons-png.flaticon.com/512/414/414825.png'
    var tempDesc = 'Rainy'
    document.querySelector('#weather h3 span').innerText = temp
    document.querySelector('#weather h3:last-child').innerText = city
    document.querySelector('#weather img').setAttribute('src', iconUrl)
    document.querySelector('#weather img').classList.add('w-50')
    document.querySelector('#weather img').setAttribute('title', tempDesc)
}