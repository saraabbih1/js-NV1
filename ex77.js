
        //include
const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
   dataa.includes(77);
   console.log(dataa.includes(77));
   //find

   const datab = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
   const ex =datab.find(n=>n===77);
   console.log(ex);
   //boucle

   const datac = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
   let exr=undefined;
   for(let i =0;i<datac.length;i++){
        if(datac[i]===77){
                exr=77;
                 break;
        }
   }
   console.log(exr);
               
       

        
   

   


 

