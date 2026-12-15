const offers = [
    {
        title: "Frontend Developer",
        company: "AMIFA",
        location: "Bamako",
        salary: 250000,
        category: "Informatique",
        isRemote: false
    },
    {
        title: "Backend Developer",
        company: "Tech Mali",
        location: "Sikasso",
        salary: 350000,
        category: "Informatique",
        isRemote: true
    },
    {
        title: "UI/UX Designer",
        company: "Digital Africa",
        location: "Bamako",
        salary: 200000,
        category: "Design",
        isRemote: true
    },
    {
        title: "Comptable",
        company: "Mali Finance",
        location: "Ségou",
        salary: 180000,
        category: "Finance",
        isRemote: false
    },
    {
        title: "Fullstack Developer",
        company: "Startup ML",
        location: "Bamako",
        salary: 400000,
        category: "Informatique",
        isRemote: true
    }
];

function analyzeOffers(offers) {
    let count = 0;
    for (i = 0; i < offers.length; i++) {
        count++;
    } return "Nombre total d'offres : " + count;
};

console.log(analyzeOffers(offers));