async function convert(){
    var currFrom = document.querySelector('#currency-from').value
    var amountFrom = document.querySelector('#amount-from').value
    var currTo = document.querySelector('#currency-to').value
    var amountTo = document.querySelector('#amount-to')

    var apiKey = 'cur_live_YrrZfp1c3jvq4m1EJHTLXAnyoqszH1PsPLGk0Jin'
    var apiUrl = `https://api.currencyapi.com/v3/latest?base_currency=${currFrom}&currencies=${currTo}&apikey=${apiKey}`
    // await Fetch Weather Data from the API
    var response = await fetch(apiUrl)
    var data = await response.json()
    var result = (data.data[currTo].value * amountFrom).toFixed(2)
    amountTo.value = result
}

document.querySelector('#convert').addEventListener('click', convert)
