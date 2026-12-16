//Promesis---- Either the reslt is obtained or not(the work is in progress,successfully completed or failed)
const promise =new promise((resolve,reject) =>
{
    setTimeout(()=>{
        resolve("found data");
    },2000);
});
promise .then((result)=>{
    console.log(result);
});
//promesis

