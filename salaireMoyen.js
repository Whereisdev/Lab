const offers = [
    { title: "Frontend", salary: 250000 },
    { title: "Backend", salary: undefined },
    { title: "Designer", salary: 200000 },
    { title: "DevOps", salary: Infinity },
    { title: "Comptable", salary: 150000 }
];

function salaireMoyen(offers) {
    if (offers.length === 0) {
        return "Pas d'offres";
    }
    let totalSalary = 0;
    let countValide = 0;
    for (const offer of offers) {
        if (!Number.isFinite(offer.salary)) {
            continue;
        }
        totalSalary += offer.salary;
        countValide++;
    }
    if (countValide === 0) {
        return "Pas d'offres"
    }
    return "Moyenne : " + totalSalary / countValide;
};
console.log(salaireMoyen(offers));