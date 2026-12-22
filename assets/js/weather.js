async function getWeather(){
    var apiKey = `9cf05fe18d7a402990693128262212`
    var cityName = 'Cairo'
    var apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityName}`
    // await -> Fetch Weather Data from the API
    var response = await fetch(apiUrl)
    var data = await response.json()

    var temp = data.current.temp_c
    var city = data.location.region
    var iconUrl = `https://${data.current.condition.icon}`
    var tempDesc = data.current.condition.text
    document.querySelector('#weather h3 span').innerText = temp
    document.querySelector('#weather h3:last-child').innerText = city
    document.querySelector('#weather img').setAttribute('src', iconUrl)
    document.querySelector('#weather img').classList.add('w-50')
    document.querySelector('#weather img').setAttribute('title', tempDesc)
}