//doublet des valeurs par la methode de map


const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const doublet = dataa.map(n=>n*2);
console.log(doublet);


// la methode de boucle
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for(let i=0;i<data.length;i++){
    data[i]*=2;
};
console.log(data);