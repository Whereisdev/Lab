let tab = [3, 8, 2, 10, 5];
function findMax(tableau) {

   if (Array.isArray(tableau)) {
      if (tableau.length === 0) {
         return "Tableau vide";
      } else {
         if (tableau.every(t => Number.isFinite(t))) {
            let max = tableau[0];
            for (const number of tableau) {
               if (number > max) {
                  max = number;
               }

            } return max;
         } else {
            return "Tous les éléments ne sont pas des nombres";
         }

      }
   } else {
      return "Pas un tableau";
   }
};
console.log(findMax([3, 8, 2, 10, 5]));
console.log(findMax([-8, -3, -12]));
console.log(findMax([7]));
console.log(findMax([]));
console.log(findMax("Bonjour"));
console.log(findMax([10, "yoo", 5]));
console.log(findMax([10, NaN, 5]));
console.log(findMax([10, Infinity, 5]));
console.log(findMax(null));






/*
let tab = [3, 8, 2, 10, 5];

for (number of tab) {
   if (number >= 10) {
      console.log(number);
   }
}
*/
