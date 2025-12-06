//Crea una funzione che somma due numeri.
//Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.
//Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile
//Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.

//dichiarativa

function somma(a, b) {
    return a + b
}
console.log(somma(10, 20)); //30
//anonima
const somma1 = function (a, b) {
    return a + b;
}
console.log(somma(2, 3));
//con arrow function
const somma2 = (a, b) => {
    return a + b;
};
console.log(somma2(2, 3)); //5



//Snack 2 Crea una arrow function che calcola
//il quadrato di un numero. Definisci una funzione chiamata quadrato che accetta 
// un numero e restituisce il suo quadrato in una sola riga.

const quadrato = (numero) => (numero * numero)





//🏆 Snack 3 Crea una funzione eseguiOperazione Definisci
//  una funzione eseguiOperazione che accetta tre parametri: due numeri 
// e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.

const somma3 = (a, b) => (a + b)
const moltiplica = (a, b) => (a * b)

const eseguiOperazione = (a, b, operazione) => operazione(a, b)
console.log(eseguiOperazione(3, 4, somma));
console.log(eseguiOperazione(3, 4, moltiplica));





//🏆 Snack 4
//Crea un generatore di funzioni creaTimer
//Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una 
// nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".

function creaTimer(time) {
    return function () {
        setTimeout(() => {
            console.log("tempo scaduto")
        }, time)

    }
}
//creo il timer
const shortTimer = creaTimer(1000);
const longTimer = creaTimer(2000);
//avvio
shortTimer();
longTimer();


//🏆 Snack 5 Crea una funzione stampaOgniSecondo con setInterval.
//Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.
//Nota: Questa funzione creerà un loop infinito. Interrompilo 
// manualmente o usa clearInterval() in un altro script.

function stampaOgniSecondo(messaggio) {
    setInterval(function () {
        console.log(messaggio);
    }, 1000);
}

stampaOgniSecondo("sto studiando le funzioni")

//🏆 Snack 6  Crea un contatore automatico con setInterval
//Definisci una funzione creaContatoreAutomatico
// che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, 
// incrementando un contatore e stampandolo.

function creaContatoreAutomatico(tempo) {
    let contatore = 0

    return function () {
        setInterval(() => {
            contatore++;
            console.log(contatore)
        }, tempo)
    };
}

//🏆 Snack 7 Crea una funzione che ferma un timer dopo un certo tempo
// Scrivi una funzione eseguiEferma che accetta un messaggio, 
// un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.

function eseguiEferma(tempoAvvio, messaggio, tempoStop) {
    const id = setInterval(() => {
        console.log(messaggio);
    }, tempoAvvio);

    setTimeout(() => {
        clearInterval(id);
    }, tempoStop);
}

eseguiAfferma("hello elys, 2000,8000");