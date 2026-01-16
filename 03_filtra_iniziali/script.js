/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];

// Dichiara la funzione qui.
const filterByInizials = (elements, initial) => {
  const filteredArray = [];
  for (let i = 0; i < elements.length; i++) {
    const currentElement = elements[i];
    const currentInitial = currentElement[0];
    if (currentInitial === initial) filteredArray.push(currentElement);
  }
  return filteredArray;
};

// Invoca la funzione qui e stampa il risultato in console

const filteredNames = filterByInizials(names, "A");
console.log(filteredNames);

//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]
