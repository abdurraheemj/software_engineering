const watch=document.getElementById("rolex")
const body=document.body
const counter=document.getElementById("h1")
const resetBtn=document.getElementById("reset")
const doubleBtn=document.getElementById("double")

counter.innerText=0;
watch.addEventListener('click',function(e)
{
counter.innerText++
if (counter.innerText==5){
body.style.backgroundColor='red';
resetBtn.removeAttribute('hidden')
}
if (counter.innerText==20){
doubleBtn.removeAttribute('hidden')
}
})
resetBtn.addEventListener('click',function(e){
counter.innerText=0;
body.style.backgroundColor='white';
resetBtn.setAttribute("hidden","")
doubleBtn.setAttribute("hidden","")
}
)
doubleBtn.addEventListener('click',function(e){
    counter.innerText=counter.innerText*2 
})