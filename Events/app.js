const print = () => {
    console.log("Btn clicked");
}
const button = document.querySelector("button");

button.addEventListener("click", (event) => { print(); })