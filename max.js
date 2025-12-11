//math.max

const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 const maxx = math.max(...dataa);
 console.log(maxx);

 //reduce

 const data1 = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 const nmbrmax = data1.reduce((acc,n)=>n>acc?n:acc,data1[0]);
 console.log(nmbrmax);

 //boucle
 
 
 const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 let max=data[0];
 for(let i=0;i<data.length;i++){
    
    if(data[i]>max){
        max =data[i];
    }
 }
 console.log(max);