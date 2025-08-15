let frase = prompt("Digite una frase para calcular cual de las palabras de esta, es más larga")
let fraseDiv = frase.split(" ")
let palabraMasLarga = ''

console.log("El array tiene " + fraseDiv.length + " elementos")

for (let i = 0; i < fraseDiv.length; i++) {
    palabraMasLarga = fraseDiv[i]
    if(palabraMasLarga.length < fraseDiv[i].length){
        palabraMasLarga = fraseDiv[i]
    }
    console.log(fraseDiv[i])
}
console.log(palabraMasLarga + " es la palabra más larga con " + palabraMasLarga.length + " elementos")