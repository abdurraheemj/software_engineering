const body=document.body
const called=document.getElementById("Called")
const notCalled=document.getElementById("notCalled")
const h1Text=document.getElementById("h1")

called.addEventListener('click',function(e){
    body.style.backgroundColor='green'
    h1Text.innerText="Adhaan Called!"

})
notCalled.addEventListener('click',function(e){
    body.style.backgroundColor='red'
    h1Text.innerText="Adhaan NOT Called!"
})