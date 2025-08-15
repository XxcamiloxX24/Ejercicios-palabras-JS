let palabra = prompt("Digite una palabra")
let palabraReversa = prompt("Digite la palabra en desorden")
let contador = 0

palabra = palabra.toLowerCase()
palabraReversa = palabraReversa.toLowerCase()

for(let i = 0; i < palabra.length; i++){
    let primeraLetra = palabra.substring(0,1);
    let cuerpo = palabra.substring(1,palabra.length-1);
    let ultimaLetra = palabra.substring(palabra.length - 1, palabra.length);
    if(palabra != palabraReversa){
        palabra = ultimaLetra + primeraLetra + cuerpo;  
        contador++;
    } else {
        break;
    }
    console.log(palabra)
}
console.log("La cantidad de veces que se rotó la palabra es: ", contador)
