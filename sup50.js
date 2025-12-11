//filter.length
 const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 const result =data.filter(n=>n>50).length;
 console.log(result);
 //boucle
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];

let i = 0;
let count = 0;

while (i < data.length) {
    if (data[i] >=50) {
        count++;
    }
    i++; 
}

console.log(count);
