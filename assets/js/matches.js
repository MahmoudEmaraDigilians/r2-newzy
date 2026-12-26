async function matches(){
    var apiKey = '3d0706e14708763882517a3a60ff059d'
    var leagues = [39, 140, 233] 
    var apiUrl = `https://v3.football.api-sports.io/fixtures?league=${leagues[0]}&season=2024`
    // await Fetch Weather Data from the API
    var response = await fetch(apiUrl, { 
        headers: { "x-apisports-key": apiKey }
    })
    var data = await response.json()
    console.log(data)
    var matches = data.response
    matches.forEach(match => {
        var matchBox = document.createElement('section')
        matchBox.setAttribute('class', 'row align-items-center justify-content-center p-3 m-auto mt-4 match-box')
        var matchBoxData = 
        `
            <p class="col-12 text-center">${ new Date(match.fixture.date).toDateString()} - ${match.fixture.status.long}</p>    
            <p class="col-3 text-end">${match.teams.home.name}</p>
            <img class="col-2 img-fluid" src="${match.teams.home.logo}">
            <p class="col-2 text-center">${match.goals.home}:${match.goals.away}</p>
            <img class="col-2 img-fluid" src="${match.teams.away.logo}">
            <p class="col-3">${match.teams.away.name}</p>
        `
        matchBox.innerHTML = matchBoxData
        document.getElementById('matches').appendChild(matchBox)
    })
}


matches()