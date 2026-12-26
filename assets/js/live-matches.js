async function liveMatches(){
    var apiKey = '905a95de93d798cbd6c6659a8fe02818b7aa76b769b65269ca5911c07bcfe9fd' 
    var apiUrl = `https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=${apiKey}`
    console.log(apiUrl)
    // await Fetch Weather Data from the API
    var matches = [
        { 
            id: 1, 
            homeName: 'Al-Ahly', 
            homeLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8wcfPp9jwAqernbO555la9zR5gVDqXA4ZNXv5bvEvqw&s=10', 
            homeScore: 1,  
            awayName: 'Zamalek', 
            awayLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7u4s_Ff9XZi4HPn2y5M6j1ewWQnyeA4TwDABLe__L0w&s=10', 
            awayScore: 1,
        },
        { 
            id: 2, 
            homeName: 'Real Madrid', 
            homeLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa5bEioJg7K8rqEX6CQqWaPdJ9rcDoFZ1hDoNdUsBeBQ&s=10', 
            homeScore: 2,  
            awayName: 'Barcelona', 
            awayLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5ZBbJifD96Vd0FDKjsmS7S2MAot_YrokONILZktnK5A&s=10', 
            awayScore: 0,
        },
        { 
            id: 3, 
            homeName: 'Man City', 
            homeLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6vNEFlzjaI9FfD8BPFKqGkTvchDiMM0JyaDyZn78gjA&s=10', 
            homeScore: 2,
            awayName: 'Liverpool', 
            awayLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ3Qu7-IykDMrpUuUgNZHBaP2QYNPFZ-NxqMKMUt2qWg&s=10', 
            awayScore: 3,
        },
    ]

    matches.forEach(m => {
        var matchBox = document.createElement('section')
        matchBox.classList.add('row')
        matchBox.classList.add('align-items-center')
        matchBox.innerHTML = 
        `
            <p class="col-3">${m.homeName}</p>
            <img class="col-2" src="${m.homeLogo}">
            <p class="col-2">${m.homeScore}:${m.awayScore}</p>
            <img class="col-2" src="${m.awayLogo}">
            <p class="col-3">${m.awayName}</p>
        `
    
        document.getElementById('live-matches').appendChild(matchBox)
    })

}