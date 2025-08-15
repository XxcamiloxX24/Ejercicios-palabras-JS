let array1 = [[8,3,5,9,0],
              [4,6,2,1,2],
              [5,1,2,3,4],
              [6,7,8,9,10],
              [5,7,2,1,3]]
             

let mayor1 = 0
let mayor2 = 0

for(let i = 0; i < array1.length;i++){
    for(let j = 0; j<array1[i].length;j++){
        if(array1[i][j] > mayor1){
            mayor1 = array1[i][j]
        } else {
            mayor1 = mayor1
        }
    }
    for(let j = 0; j<array1[i].length;j++){
        if(array1[i][j] > mayor2){
            if(array1[i][j] < mayor1){
                mayor2 = array1[i][j]
            }
        } 
    }

    console.log("La suma del vector " + i + " es: " + (mayor1+mayor2))
    mayor1 = 0
    mayor2 = 0
}