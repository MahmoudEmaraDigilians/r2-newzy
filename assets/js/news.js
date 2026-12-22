async function getNewsArticles(category){
    var apiKey = 'd12408cdc9798e1f21180a29d2cc65c5'
    var apiUrl = `https://gnews.io/api/v4/search?q=${category}&lang=en&apikey=${apiKey}&max=4`
    // await Fetch Weather Data from the API
    var response = await fetch(apiUrl)
    var data = await response.json()
    var articles = data.articles    

    /*
    // Convert JS Data into JSON Data
    var jsonArticles = JSON.stringify(articles)
    console.log(articles)
    console.log('---------------------')
    console.log(jsonArticles)
    console.log('---------------------')
    
    // Convert JSON Data into JS Data
    var newArticles = JSON.parse(jsonArticles)
    console.log(newArticles)
    */


    articles.forEach(a => {
        var article =
        `    
        <img src="${a.image}" class="img-fluid">
        <h3 class="h2 my-2" style="font-family: 'Edu VIC WA NT Hand', cursive;">${a.title}</h3>
        <p>${a.description}</p>
        <div class="row">
        <p class="col-6">${a.publishedAt}</p>
        <p class="col-6 text-end">
         <img class="w-25" src="https://static.vecteezy.com/system/resources/previews/067/565/499/non_2x/fox-news-channel-logo-rounded-icon-free-png.png">
         ${a.source.name}
         </p>
        </div>
        `
    
        var newsSec = document.createElement('section')  // <section></section>
        newsSec.classList.add('col-lg-3')
        newsSec.classList.add('col-md-6')
        newsSec.classList.add('col-sm-12')
        newsSec.innerHTML = article
        document.getElementById(category).appendChild(newsSec)
    })
}