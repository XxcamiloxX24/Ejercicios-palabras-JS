let frase = "buenos dias adso"
let s = frase.split(' ')


let search = prompt("Palabra a buscar: ")

for(let i = 0; i < s.length; i++){
    if(search == s[i]){
        alert("Se encontró la palabra " + search + " en la posición #" + i)
    }
}
console.log(s)
