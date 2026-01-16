/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];

// Dichiara la funzione qui.

function getInitials(strings) {
  const initials = [];
  for (let i = 0; i < strings.length; i++) {
    const currentInitial = strings[i][0];
    initials.push(currentInitial);
  }
  return initials;
}

// Invoca la funzione qui e stampa il risultato in console

const nameInitials = getInitials(names);
console.log(nameInitials);

//Risultato atteso: ["A", "L", "M", "A", "G", "A"]
