//every

const data = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
  const positif = data.every(n=>n>0);
  console.log(positif);
  //boucle 
  const dataa = [12, 5, 8, 130, 44, 9, 2, 77, 21, 56, 3, 99, 14, 28, 1, 65, 7, 38, 11, 50];
  let reslt=true;
  for(let i;i<data.length;i++){
    if(data[i]<0){
        reslt= false;
        break;
    }
  }
  console.log(reslt);