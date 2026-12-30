
const skills = [
  {
    id: '01',
    baseColor: '#DFFF55',
    category: 'Frontend',
    items: [
        {
            'id': 1,
            'title': 'HTML',
            'icon': '<i class="fa-brands fa-html5"></i>',
            'rated': 95
        },
        {
            'id': 2,
            'title': 'CSS',
            'icon': '<i class="fa-brands fa-css3-alt"></i>',
            'rated': 93
        },
        {
            'id': 3,
            'title': 'JavaScript',
            'icon': '<i class="fa-brands fa-square-js"></i>',
            'rated': 85
        },
        {
            'id': 4,
            'title': 'TypeScript',
            'icon': '<i class="fa-brands fa-typescript"></i>',
            'rated': 75
        },
        {
            'id': 5,
            'title': 'Bootstrap',
            'icon': '<i class="fa-brands fa-bootstrap"></i>',
            'rated': 85
        },
        {
            'id': 6,
            'title': 'Tailwind CSS',
            'icon': '<i class="fa-brands fa-tailwind-css"></i>',
            'rated': 90
        },
        {
            'id': 7,
            'title': 'React.js',
            'icon': '<i class="fa-brands fa-react"></i>',
            'rated': 80
        },
        {
            'id': 8,
            'title': 'Vue',
            'icon': '<i class="fa-brands fa-vuejs"></i>',
            'rated': 80
        },
    ]
  },
  {
    id: '02',
    baseColor: '#B8C7FF',
    category: 'Backend',
    items: [
        {
            'id': 9,
            'title': 'Java',
            'icon': '<i class="fa-brands fa-java"></i>',
            'rated': 80
        },
        {
            'id': 10,
            'title': 'Spring Boot',
            'icon': '<i class="fa-solid fa-leaf"></i>',
            'rated': 75
        },
        {
            'id': 11,
            'title': 'PHP',
            'icon': '<i class="fa-brands fa-php"></i>',
            'rated': 80
        },
        {
            'id': 12,
            'title': 'Laravel',
            'icon': '<i class="fa-brands fa-laravel"></i>',
            'rated': 75
        },
        {
            'id': 13,
            'title': 'RESTAPIs',
            'icon': '<i class="fa-solid fa-plug"></i>',
            'rated': 80
        },
    ]
  },
  {
    id: '03',
    baseColor: '#FFB59A',
    category: 'Database',
    items: [
        {
            'id': 14,
            'title': 'SQL Server',
            'icon': '<i class="fa-solid fa-database"></i>',
            'rated': 80
        },
        {
            'id': 15,
            'title': 'MySQL',
            'icon': '<i class="fa-solid fa-database"></i>',
            'rated': 85
        },
        {
            'id': 16,
            'title': 'PostgreSQL',
            'icon': '<i class="fa-brands fa-postgresql"></i>',
            'rated': 75
        },
    ]
  },
  {
    id: '04',
    baseColor: '#F9DFA0',
    category: 'Microsoft-Office',
    items: [
        {
            'id': 17,
            'title': 'Word',
            'icon': '<i class="fa-solid fa-file-word"></i>',
            'rated': 90
        },
        {
            'id': 18,
            'title': 'Excel',
            'icon': '<i class="fa-solid fa-file-excel"></i>',
            'rated': 85
        },
        {
            'id': 19,
            'title': 'Power Point',
            'icon': '<i class="fa-solid fa-file-powerpoint"></i>',
            'rated': 90
        },
    ]
  },
  {
    id: '05',
    baseColor: '#B5E2D0',
    category: 'Tools & Editors',
    items: [
        {
            'id': 20,
            'title': 'VS Code',
            'icon': '<i class="fa-solid fa-code"></i>',
            'rated': 95
        },
        {
            'id': 21,
            'title': 'IntelliJ IDEA',
            'icon': '<i class="fa-solid fa-terminal"></i>',
            'rated': 80
        },
        {
            'id': 22,
            'title': 'Git',
            'icon': '<i class="fa-brands fa-git-alt"></i>',
            'rated': 85
        },
        {
            'id': 23,
            'title': 'GitHub',
            'icon': '<i class="fa-brands fa-github"></i>',
            'rated': 85
        },
        {
            'id': 24,
            'title': 'Postman',
            'icon': '<i class="fa-solid fa-vial"></i>',
            'rated': 80
        },
        {
            'id': 25,
            'title': 'XAMPP',
            'icon': '<i class="fa-solid fa-server"></i>',
            'rated': 80
        },
    ]
  }
];


const skillLayer = document.querySelector('.skills-layer');

skills.forEach(element => {
    // console.log(element.id);
    skillLayer.innerHTML += `
        <h3 class="skills-category cate-color-${element.id}">
            <span>${element.id}</span>
            ${element.category}
        </h3>
        <div class="skills-items cate-${element.id}">

        </div>
    `

    document.querySelector(`.cate-color-${element.id} span`).style.backgroundColor = element.baseColor;

    const skillsItems = document.querySelector(`.cate-${element.id}`)
    element.items.forEach(item => {
        skillsItems.innerHTML += `
            <div class="card-item card-${item.id}">
                ${item.icon}
                <span>${item.rated}%</span>
                <p>${item.title}</p>
                <div>
                    <p class="rated-${item.id}"></p>
                </div>
            </div>
            `
            const percentRated = document.querySelector(`.rated-${item.id}`);
            const baseColor = document.querySelector(`.card-${item.id} i`);
        baseColor.style.backgroundColor = element.baseColor;
        percentRated.style.backgroundColor = element.baseColor;
        percentRated.style.width = `${item.rated}%`;
        // console.log(percentRated);
        
        baseColor.style.animation = 'pulse 1s ease'
    })
});


