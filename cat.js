const URL="https://catfact.ninja/facts";
const factPara=document.querySelector("#fact");
const factbtn=document.querySelector("#btn");


const getFacts=async ()=>{
    console.log("Getting Data......")
    let response=await fetch(URL);
console.log(response);// JSON formate
let data=await response.json();
factPara.innerText=data.data[4].fact;
};
factbtn.addEventListener("click",getFacts);