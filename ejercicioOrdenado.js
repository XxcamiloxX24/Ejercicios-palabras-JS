let vectorDesordenado = [6,3,2,1,4,7,8,9,14,12,11,10,13,5,17,16,15,18,19,20]



let vectorAscendente = []
let vectorDescendente = []
let menor = 1
let mayor1 = 0
for(let j = 0; j < vectorDesordenado.length; j++){
    for(let i = 0; i < vectorDesordenado.length; i++){
        if(vectorDesordenado[i] > mayor1){
            mayor1 = vectorDesordenado[i]
        }
    }
    for(let i = 0; i < vectorDesordenado.length; i++){
        if(vectorDesordenado[i] == mayor1){
            vectorDesordenado[i] = 0
        }
    }

    vectorDescendente.push(mayor1)
    mayor1 = 0

}
console.log(vectorDescendente)

let vectorDesordenadoCopy = [6,3,2,1,4,7,8,9,14,12,11,10,13,5,17,16,15,18,19,20]


    for(let i = 0; i < vectorDesordenadoCopy.length; i++){
        menor = vectorDesordenadoCopy[0]
        ind = 0
        for(let j = 0; j < vectorDesordenadoCopy.length; j++){
            if(vectorDesordenadoCopy[j] < menor){
                menor = vectorDesordenadoCopy[j]   
                ind = j; 
            }
        }
        vectorAscendente.push(menor)
        vectorDesordenadoCopy[ind] = 20
    }

    
console.log(vectorAscendente)

