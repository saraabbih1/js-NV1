
//filter
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const sup20=data.filter(n=>n>20);
console.log(sup20);
//boucle 
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
let sup=[];
for (let i =0;i<data.length;i++){
if(data[i]>20){
sup.push(data[i]);
};
}
console.log(sup);