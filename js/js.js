let btn1=document.getElementById("btn").onclick=(e)=>{
    addEventListener("click",function(){changecolor(e,"btn1")})
};
function changecolor(num , name){
    document.body.style.backgroundColor="red";
console.log(num);
console.log(name);
}