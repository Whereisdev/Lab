function calculate(a, operator, b) {
    if (Number.isFinite(a) && Number.isFinite(b)) {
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
                } else {
                    return a / b;
                }
            default:
                return "Erreur: Operateur inconnu";
        }
    } else {
        return "Non valide";
    }

}
console.log(calculate(10, "+", 5)); // 15
console.log(calculate(10, "-", 5)); // 5
console.log(calculate(10, "*", 5)); // 50
console.log(calculate(10, "/", 5)); // 2
console.log(calculate(10, "%", 5)); // Erreur
console.log(calculate(10, "/", 0));
console.log(calculate("10", "+", 5));