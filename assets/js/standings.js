async function standings(){
    var apiKey = '3d0706e14708763882517a3a60ff059d'
    var leagues = [39, 140, 233] 
    var apiUrl = `https://v3.football.api-sports.io/standings?league=${leagues[1]}&season=2024`
    // await Fetch Weather Data from the API
    var response = await fetch(apiUrl, { 
        headers: { "x-apisports-key": apiKey }
    })
    var data = await response.json()
    document.querySelector('#league-name').innerHTML = 
    `
    <img class="img-fluid" src="${data.response[0].league.logo}">
    <span>${data.response[0].league.name}</span>
    `
    var teamsData = data.response[0].league.standings[0]
    teamsData.forEach(teamApiData => {
        var teamRow = document.createElement('tr')
        var teamData = 
        `
            <td>${teamApiData.rank}</td>
            <td>
                <img style="width: 30px" src="${teamApiData.team.logo}">
                ${teamApiData.team.name}
            </td>
            <td>${teamApiData.all.played}</td>
            <td>${teamApiData.all.win}</td>
            <td>${teamApiData.all.draw}</td>
            <td>${teamApiData.all.lose}</td>
            <td>${teamApiData.all.goals.for}</td>
            <td>${teamApiData.all.goals.against}</td>
            <td>${teamApiData.all.goals.for - teamApiData.all.goals.against}</td>
            <td>${teamApiData.points}</td>
        `
        teamRow.innerHTML = teamData
        document.querySelector('#standings tbody').appendChild(teamRow)
    })    
}


standings()