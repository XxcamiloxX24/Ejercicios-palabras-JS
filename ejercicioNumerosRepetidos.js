let vector = [4,4,4,1,1,2,6,7]
let contador = 0

for(let i = 0; i < vector.length; i++){
    for(let j = 0; j < vector.length; j++){
        if(vector[i] == vector[j]){
            contador++;
        }
    }
    console.log("El numero " + vector[i] + " Se repitió " + contador + " veces")
    contador = 0;

}