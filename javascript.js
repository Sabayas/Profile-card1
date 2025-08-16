let body = document.querySelector('body')

const profiles = [
    {
        name: "Frank Miller",
        profession: "DevOps Engineer",
        skill: "Docker",
        image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        name: "Grace Lee",
        profession: "Backend Developer",
        skill: "Node.js",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        name: "Henry Adams",
        profession: "Cloud Architect",
        skill: "AWS",
        image: "https://randomuser.me/api/portraits/men/65.jpg"
    },
    {
        name: "Isabella Turner",
        profession: "Frontend Developer",
        skill: "React",
        image: "https://randomuser.me/api/portraits/women/22.jpg"
    },
    {
        name: "Jack Wilson",
        profession: "Machine Learning Engineer",
        skill: "TensorFlow",
        image: "https://randomuser.me/api/portraits/men/76.jpg"
    }
];


profiles.forEach(profiles => {
body.innerHTML +=  `<div class="card">
            <div class="card-header">
            <img src=${profiles.image} alt="">
            <h1 class="name">${profiles.name}</h1>
            <h2 class="profession">${profiles.profession}</h2>
            <div class="skills"><h2 class="skill">${profiles.skill}</h2></div>
            <div class="card-hire">
                <button class="btn">Hire Me</button>
            </div>`
});