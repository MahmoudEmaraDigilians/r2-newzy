function getNewsArticles(category){
    var articles = [
        {
            id: 1, 
            title: 'Article 1', 
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam similique distinctio culpa velit sequi nulla quibusdam laborum ab vitae...', 
            imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL41z8zKj9O2t_FGnkO2t8hi0igGe5lYq62nwRdk-fuw&s=10',
            createdAt: new Date('2026-12-20 13:25:19'),
            authorName: 'Fox News',
            authorLogo: 'https://static.vecteezy.com/system/resources/previews/067/565/499/non_2x/fox-news-channel-logo-rounded-icon-free-png.png'
        },
        {
            id: 2, 
            title: 'Article 2', 
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam similique distinctio culpa velit sequi nulla quibusdam laborum ab vitae...', 
            imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL41z8zKj9O2t_FGnkO2t8hi0igGe5lYq62nwRdk-fuw&s=10',
            createdAt: new Date('2026-12-20 13:25:19'),
            authorName: 'BBC News',
            authorLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOEGxj_WVCN1QNtYGxc-AVwwGS1Fc6KfiT2AYnNOSi5A&s=10'
        },
        {
            id: 3, 
            title: 'Article 3', 
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam similique distinctio culpa velit sequi nulla quibusdam laborum ab vitae...', 
            imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL41z8zKj9O2t_FGnkO2t8hi0igGe5lYq62nwRdk-fuw&s=10',
            createdAt: new Date('2026-12-20 13:25:19'),
            authorName: 'CNN',
            authorLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-F67n1oOdGiOuuldVaU_LJZBRJh7uXjNpiAUAQKI1EQ&s=10'
        },
        {
            id: 4, 
            title: 'Article 4', 
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam similique distinctio culpa velit sequi nulla quibusdam laborum ab vitae...', 
            imgUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL41z8zKj9O2t_FGnkO2t8hi0igGe5lYq62nwRdk-fuw&s=10',
            createdAt: new Date('2026-12-20 13:25:19'),
            authorName: 'Extra News',
            authorLogo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRApKi1JYI3laRk6xAXqyzAyFpZCoL37Kax46bd6ezuAg&s=10'
        }
    ]

    articles.forEach(a => {
        var article =
        `    
        <img src="${a.imgUrl}" class="img-fluid">
        <h3 class="h2 my-2" style="font-family: 'Edu VIC WA NT Hand', cursive;">${a.title}</h3>
        <p>${a.description}</p>
        <div class="row">
        <p class="col-6">${a.createdAt}</p>
        <p class="col-6 text-end"><img class="w-25" src="${a.authorLogo}"> ${a.authorName}</p>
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