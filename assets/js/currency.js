async function getExchangeRates(curr){
    var apiKey = 'cur_live_YrrZfp1c3jvq4m1EJHTLXAnyoqszH1PsPLGk0Jin'
    var apiUrl = `https://api.currencyapi.com/v3/latest?base_currency=${curr}&currencies=EGP&apikey=${apiKey}`
    // await Fetch Weather Data from the API
    var response = await fetch(apiUrl)
    var data = await response.json()
    var rate = data.data.EGP.value
    
    var currencyBox = document.createElement('section')
    currencyBox.classList.add('row')
    currencyBox.innerHTML = 
    `    
    <p class="col-6">${curr.toUpperCase()}</p>
    <p class="col-6">${rate.toFixed(2)}</p>
    `
    document.getElementById('currency').appendChild(currencyBox)
}