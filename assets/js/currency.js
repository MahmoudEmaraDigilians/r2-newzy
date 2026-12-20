function getExchangeRates(curr){

    var rate = 54.87
    
    var currencyBox = document.createElement('section')
    currencyBox.classList.add('row')
    currencyBox.innerHTML = 
    `    
    <p class="col-6">${curr.toUpperCase()}</p>
    <p class="col-6">${rate}</p>
    `
    document.getElementById('currency').appendChild(currencyBox)
}