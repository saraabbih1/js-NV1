//reduce

const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const sommee = dataa.reduce((acc,n)=>(acc+(n+1)),0);
const moyennee = sommee / dataa.length;
 console.log(moyenne);


 //boucle 
 const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 let somme=0;
 let moyenne=0;
 for(let i = 0;i<data.length;i++){
    somme+=data[i];
    moyenne=somme/data.length;
};
console.log(moyenne);