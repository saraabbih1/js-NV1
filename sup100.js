  
  //some
  const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
  reslt=data.some(n=>n>100);
  console.log(reslt);

  //boucle
   const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
   let i=0
   let reslt=false;
  while(i<data.length){
    if(data[i]>100){
        reslt=true;
        break;

    }
    i++;
  };
  console.log(reslt);