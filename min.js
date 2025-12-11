//math.min

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 const min = math.min(...data);
 console.log(min);

 //reduce

 const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 const nmbrmin = dataa.reduce((acc,n)=>n<acc?n:acc,dataa[0]);
 console.log(nmbrmin);

 //boucle
 
 
 const data1 = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
 let minn=data1[0];
 for(let i=0;i<data1.length;i++){
    
    if(data[i]<minn){
        min =data[i];
    }
 }
 console.log(minn);