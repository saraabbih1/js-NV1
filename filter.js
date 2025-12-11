


//1. Récupérer tous les nombres pairs
//filter
const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const pairs = data.filter(n => n % 2 === 0);
console.log(pairs);
//avec boucle for
const datas = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for (let i = 0; i <= data.length; i++) {
    if (datas[i] % 2 === 0);

};
console.log(datas[i]);

//2. Récupérer tous les nombres impairs
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
const impair = dataa.filter(n => n % 2 != 0);
console.log(impair);
//avec boucle for
const datae = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
for (let i = 0; i <= datae.length; i++) {
    if (datae[i] % 2 != 0);
};
console.log(datae[i]);