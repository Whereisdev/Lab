function calculate(a, operator, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return "Non valide";
    } else {
        switch (operator) {
            case "+":
                return a + b;
            case "-":
                return a - b;
            case "*":
                return a * b;
            case "/":
                if (b === 0) {
                    return "Operation Impossible";
                }
                return a / b;
            default:
                return "Erreur: Operateur inconnu";
        }
    }

}
console.log(calculate(10, "+", 5)); // 15
console.log(calculate(10, "-", 5)); // 5
console.log(calculate(10, "*", 5)); // 50
console.log(calculate(10, "/", 5)); // 2
console.log(calculate(10, "%", 5)); // Erreur
console.log(calculate(10, "/", 0));
console.log(calculate("10", "+", 5));


// Modulo

function identifyOffer(index) {
    if (index % 2 === 0) {
        return "Offre A";
    }
    return "Offre B"
}

console.log(identifyOffer(0)); // Offre A
console.log(identifyOffer(1)); // Offre B
console.log(identifyOffer(2)); // Offre A
console.log(identifyOffer(3)); // Offre B